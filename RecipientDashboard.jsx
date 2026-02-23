// src/pages/RecipientDashboard.jsx
import { useState, useEffect, useRef } from "react";
import { useAuth } from "../context/AuthContext";

const HOSPITAL_API =
  "http://localhost/bloodcare-api/get_hospital_requirements.php";
const ALERT_API = "http://localhost/bloodcare-api/alert_request.php";
const CREATE_REQUEST_API =
  "http://localhost/bloodcare-api/create_blood_request.php";
const RECIPIENT_OFFERS_API =
  "http://localhost/bloodcare-api/get_recipient_offers.php";

const RecipientDashboard = () => {
  const { user } = useAuth();

  // ---------- Hospital search ----------
  const [city, setCity] = useState(user?.city || "");
  const [group, setGroup] = useState(user?.bloodGroup || "");
  const [results, setResults] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [firstSearchDone, setFirstSearchDone] = useState(false);

  // ---------- “Alert me” form ----------
  const [showAlertForm, setShowAlertForm] = useState(false);
  const [alertForm, setAlertForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
  });
  const [alertStatus, setAlertStatus] = useState(null); // { type, message }

  // ---------- Create blood request (for donor matching) ----------
  const [requestStatus, setRequestStatus] = useState(null); // { type, message }

  // ---------- Donor offers for this recipient ----------
  const [offers, setOffers] = useState([]);
  const [offersLoading, setOffersLoading] = useState(false);
  const [offersError, setOffersError] = useState("");

  const loadMoreRef = useRef(null);

  // =====================================================
  // 1. Fetch hospitals with pagination
  // =====================================================
  const fetchHospitals = async (pageToLoad, append = false) => {
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams();
      if (city) params.append("city", city);
      if (group) params.append("group", group);
      params.append("page", String(pageToLoad));
      params.append("limit", "5");

      const res = await fetch(`${HOSPITAL_API}?${params.toString()}`);
      const data = await res.json();

      if (!data.success) {
        setError(data.message || "Failed to load hospital data.");
        return;
      }

      if (append) {
        setResults((prev) => [...prev, ...(data.data || [])]);
      } else {
        setResults(data.data || []);
      }

      setHasMore(Boolean(data.has_more));
      setPage(pageToLoad);
      setFirstSearchDone(true);
    } catch (err) {
      console.error("fetchHospitals error:", err);
      setError("Server error. Check PHP API / XAMPP.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setAlertStatus(null);
    setRequestStatus(null);
    fetchHospitals(1, false);
  };

  // =====================================================
  // 2. Infinite scroll for hospitals
  // =====================================================
  useEffect(() => {
    if (!hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting && !loading) {
          fetchHospitals(page + 1, true);
        }
      },
      { threshold: 1 }
    );

    const current = loadMoreRef.current;
    if (current) observer.observe(current);

    return () => {
      if (current) observer.unobserve(current);
      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasMore, loading, page, city, group]);

  // =====================================================
  // 3. Alert form handlers
  // =====================================================
  const handleAlertInputChange = (e) => {
    const { name, value } = e.target;
    setAlertForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAlertSubmit = async (e) => {
    e.preventDefault();
    setAlertStatus(null);

    if (!city || !group) {
      setAlertStatus({
        type: "error",
        message:
          "Please select city and blood group above before requesting an alert.",
      });
      return;
    }

    try {
      const payload = {
        ...alertForm,
        city,
        blood_group: group,
      };

      const res = await fetch(ALERT_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setAlertStatus({
          type: "success",
          message:
            data.message ||
            "Alert request saved. We will notify you when matching blood is available.",
        });
        setShowAlertForm(false);
      } else {
        setAlertStatus({
          type: "error",
          message:
            data.message ||
            "Could not save alert request. Please try again later.",
        });
      }
    } catch (err) {
      console.error("handleAlertSubmit error:", err);
      setAlertStatus({
        type: "error",
        message: "Server error. Check PHP alert_request.php.",
      });
    }
  };

  // =====================================================
  // 4. Create blood request entry (for matching with donors)
  // =====================================================
  const handleCreateBloodRequest = async () => {
    if (!user) {
      setRequestStatus({
        type: "error",
        message: "Please log in again to create a blood request.",
      });
      return;
    }

    if (!city || !group) {
      setRequestStatus({
        type: "error",
        message: "Please select city and blood group first.",
      });
      return;
    }

    try {
      const payload = {
        requester_id: user.id, // must match blood_requests.requester_id in DB
        requester_name: user.name || user.username || "Recipient",
        city,
        blood_group: group,
        units_needed: 1,
        hospital_name: "",
      };

      const res = await fetch(CREATE_REQUEST_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setRequestStatus({
          type: "success",
          message: data.message || "Blood request created.",
        });
        // reload donor offers automatically after creating request
        // small delay to allow DB insert to finish
        setTimeout(() => {
          loadRecipientOffers();
        }, 400);
      } else {
        setRequestStatus({
          type: "error",
          message:
            data.message || "Could not create blood request. Try again later.",
        });
      }
    } catch (err) {
      console.error("handleCreateBloodRequest error:", err);
      setRequestStatus({
        type: "error",
        message: "Server error while creating blood request.",
      });
    }
  };

  // =====================================================
  // 5. Load donors who responded to this recipient’s requests
  //    IMPORTANT: backend expects requester_id (or request_id) — send requester_id
  // =====================================================
  const loadRecipientOffers = async (signal) => {
    // ensure user.id exists
    if (!user || (!user.id && !user.username && !user.email)) {
      setOffers([]);
      setOffersError("Please login to see donor responses.");
      return;
    }

    // preferred: use numeric id if available
    const requesterId = user.id ?? null;
    if (!requesterId) {
      // fallback to requester_name if PHP supports it (but earlier API expects requester_id)
      setOffers([]);
      setOffersError("No requester id available. Cannot load responses.");
      return;
    }

    try {
      setOffersLoading(true);
      setOffersError("");

      const params = new URLSearchParams();
      params.append("requester_id", String(requesterId));

      const res = await fetch(`${RECIPIENT_OFFERS_API}?${params.toString()}`, {
        signal,
      });

      // if backend returns an error code, try to parse message for helpful info
      const data = await res.json().catch(() => null);

      if (!res.ok) {
        console.error("get_recipient_offers returned non-OK", res.status, data);
        setOffersError(
          data?.message ||
            `Server returned ${res.status}. Check server log and ensure get_recipient_offers.php accepts requester_id.`
        );
        setOffers([]);
        return;
      }

      if (data && data.success) {
        setOffers(data.data || []);
      } else {
        setOffersError(
          data?.message || "Unable to load donor responses right now."
        );
        setOffers([]);
      }
    } catch (err) {
      if (err.name === "AbortError") return;
      console.error("loadRecipientOffers error:", err);
      setOffersError("Server error while loading donor responses.");
      setOffers([]);
    } finally {
      setOffersLoading(false);
    }
  };

  useEffect(() => {
    // call when component mounts and whenever user changes
    const controller = new AbortController();
    loadRecipientOffers(controller.signal);
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  // =====================================================
  // RENDER
  // =====================================================
  return (
    <div className="container py-5">
      <h2 className="mb-3">I need blood</h2>
      <p className="text-muted">
        Search hospitals that have active blood requirements. This data is
        fetched from the backend (PHP + MySQL).
      </p>

      {/* Search Form */}
      <form
        onSubmit={handleSearch}
        className="card p-3 mb-4 shadow-sm recipient-search"
      >
        <div className="row g-3">
          <div className="col-md-4">
            <label className="form-label">City</label>
            <input
              className="form-control"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. Mumbai"
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Blood group</label>
            <select
              className="form-select"
              value={group}
              onChange={(e) => setGroup(e.target.value)}
            >
              <option value="">Any</option>
              <option>O+</option>
              <option>O-</option>
              <option>A+</option>
              <option>A-</option>
              <option>B+</option>
              <option>B-</option>
              <option>AB+</option>
              <option>AB-</option>
            </select>
          </div>
          <div className="col-md-4 d-flex align-items-end gap-2">
            <button className="btn btn-danger w-100" disabled={loading}>
              {loading ? "Searching..." : "Search hospitals"}
            </button>
          </div>
        </div>
      </form>

      {/* Error */}
      {error && <div className="alert alert-warning">{error}</div>}

      {/* Results */}
      <h4>Matching hospitals</h4>

      {!loading && !error && firstSearchDone && results.length === 0 && (
        <p className="text-muted small">
          No matching hospitals found. You can request an alert below and we’ll
          contact you when matching blood is available.
        </p>
      )}

      {results.map((h) => (
        <div key={h.id} className="card mb-3 shadow-sm">
          <div className="card-body">
            <h5>{h.hospital_name}</h5>
            <p className="mb-1">
              <strong>City:</strong> {h.city} &nbsp;|&nbsp;
              <strong>Blood group:</strong> {h.blood_group}
            </p>
            <p className="mb-1">
              <strong>Units needed:</strong> {h.units_needed} &nbsp;|&nbsp;
              <strong>Urgency:</strong> {h.urgency}
            </p>
            {h.address && (
              <p className="mb-1">
                <strong>Address:</strong> {h.address}
              </p>
            )}
            {h.contact_phone && (
              <p className="mb-0">
                <strong>Contact:</strong> {h.contact_phone}
              </p>
            )}
          </div>
        </div>
      ))}

      {/* Infinite scroll sentinel */}
      {results.length > 0 && hasMore && (
        <div ref={loadMoreRef} style={{ height: "1px" }} />
      )}

      {results.length > 0 && !hasMore && firstSearchDone && (
        <p className="text-muted small text-center mt-3">
          No more hospitals to load.
        </p>
      )}

      {loading && results.length > 0 && (
        <p className="text-muted small text-center mt-2">Loading more...</p>
      )}

      {/* -------- Alert request section -------- */}
      <div className="card mt-4 shadow-sm">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h5 className="mb-0">Can&apos;t find a match right now?</h5>
            <button
              type="button"
              className="btn btn-outline-danger btn-sm"
              onClick={() => setShowAlertForm((prev) => !prev)}
            >
              {showAlertForm ? "Close" : "Notify me when available"}
            </button>
          </div>
          <p className="text-muted small mb-3">
            Submit your details and we&apos;ll contact you when a hospital in{" "}
            {city || "your city"} needs blood group {group || "(any)"}.
          </p>

          {showAlertForm && (
            <form onSubmit={handleAlertSubmit} className="row g-3">
              <div className="col-md-4">
                <label className="form-label">Name</label>
                <input
                  name="name"
                  className="form-control"
                  value={alertForm.name}
                  onChange={handleAlertInputChange}
                  required
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={alertForm.email}
                  onChange={handleAlertInputChange}
                  required
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">Phone (optional)</label>
                <input
                  name="phone"
                  className="form-control"
                  value={alertForm.phone}
                  onChange={handleAlertInputChange}
                />
              </div>

              <div className="col-12 d-flex justify-content-end">
                <button type="submit" className="btn btn-danger">
                  Save alert request
                </button>
              </div>
            </form>
          )}

          {alertStatus && (
            <div
              className={`alert mt-3 ${
                alertStatus.type === "success"
                  ? "alert-success"
                  : "alert-warning"
              }`}
            >
              {alertStatus.message}
            </div>
          )}
        </div>
      </div>

      {/* -------- Blood request + donor offers section -------- */}
      <div className="card mt-4 shadow-sm">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h5 className="mb-0">Requests needing your help</h5>
            <button
              type="button"
              className="btn btn-outline-danger btn-sm"
              onClick={handleCreateBloodRequest}
            >
              Create blood request
            </button>
          </div>

          {requestStatus && (
            <div
              className={`alert mt-2 ${
                requestStatus.type === "success"
                  ? "alert-success"
                  : "alert-warning"
              }`}
            >
              {requestStatus.message}
            </div>
          )}
        </div>
      </div>

      {/* Donor offers */}
      <div className="card mt-4 shadow-sm">
        <div className="card-body">
          <h4 className="mb-3">Donors who want to help you</h4>

          {offersLoading && (
            <p className="text-muted small">Loading donor responses...</p>
          )}

          {offersError && (
            <div className="alert alert-warning">{offersError}</div>
          )}

          {!offersLoading && !offersError && offers.length === 0 && (
            <p className="text-muted small">
              No donor has responded to your requests yet.
            </p>
          )}

          {offers.map((o) => (
            <div key={o.id} className="border rounded p-3 mb-3">
              <p className="mb-1">
                <strong>Donor:</strong> {o.donor_name} ({o.donor_blood_group})
              </p>
              {o.donor_city && (
                <p className="mb-1">
                  <strong>Donor city:</strong> {o.donor_city}
                </p>
              )}
              <p className="mb-1">
                <strong>For your request:</strong> {o.city} – {o.blood_group} –{" "}
                {o.units_needed} unit(s)
              </p>
              {o.hospital_name && (
                <p className="mb-1">
                  <strong>Hospital:</strong> {o.hospital_name}
                </p>
              )}
              <p className="mb-0">
                <strong>Status:</strong> {o.donor_status}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecipientDashboard;
