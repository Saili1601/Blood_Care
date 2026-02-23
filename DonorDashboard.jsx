// src/pages/DonorDashboard.jsx
import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const BLOOD_REQUESTS_API =
  "http://localhost/bloodcare-api/get_blood_requests.php";
const DONOR_INTEREST_API = "http://localhost/bloodcare-api/donor_interest.php";

const DonorDashboard = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  // donor profile inputs (kept from your previous UI)
  const [bloodGroup, setBloodGroup] = useState(user?.bloodGroup || "");
  const [amount, setAmount] = useState(user?.donateAmount || "");
  const [city, setCity] = useState(user?.city || "");

  // Requests (recipients) state
  const [requests, setRequests] = useState([]);
  const [loadingRequests, setLoadingRequests] = useState(false);
  const [requestsError, setRequestsError] = useState(null);

  // interest saving state
  const [interestLoadingId, setInterestLoadingId] = useState(null);
  const [interestMessage, setInterestMessage] = useState(null);

  useEffect(() => {
    // Fetch matching recipient requests automatically if donor has city/group
    const loadRequests = async () => {
      // require city & blood group to filter; if missing, don't auto-fetch
      if (!city || !bloodGroup) {
        setRequests([]);
        return;
      }

      setLoadingRequests(true);
      setRequestsError(null);

      try {
        const params = new URLSearchParams();
        params.append("city", city);
        params.append("group", bloodGroup);

        const res = await fetch(`${BLOOD_REQUESTS_API}?${params.toString()}`);
        const data = await res.json();

        if (res.ok && data.success) {
          setRequests(data.data || []);
        } else {
          setRequests([]);
          setRequestsError(data.message || "Failed to load requests");
        }
      } catch (err) {
        console.error("Failed to fetch requests:", err);
        setRequests([]);
        setRequestsError("Server error while fetching requests. Check API.");
      } finally {
        setLoadingRequests(false);
      }
    };

    loadRequests();
  }, [city, bloodGroup]);

  const saveDonorDetails = () => {
    if (!bloodGroup || !amount || !city) {
      alert("Please fill city, blood group and amount.");
      return;
    }
    // update local app user (your auth context)
    const updated = { ...user, bloodGroup, donateAmount: amount, city };
    // save to localStorage (your existing pattern)
    const users = JSON.parse(localStorage.getItem("users") || "[]").map((u) =>
      u.id === user.id ? updated : u
    );
    localStorage.setItem("users", JSON.stringify(users));
    login(updated);
    alert("Details saved. Now fill health form if needed.");
    navigate("/health-form");
  };

  const handleExpressInterest = async (request) => {
    if (!user) {
      alert("Please login to respond to requests.");
      navigate("/login");
      return;
    }

    // prevent duplicate click
    setInterestLoadingId(request.id);
    setInterestMessage(null);

    try {
      const payload = {
        donor_id: user.id || user?.userId || null, // adjust depending on how you store user id
        donor_name: user.name || user.fullName || user.username || "Anonymous",
        donor_email: user.email || user?.userEmail || "",
        donor_city: city || user.city || "",
        donor_blood_group: bloodGroup || user.bloodGroup || "",
        requirement_id: request.id,
      };

      const res = await fetch(DONOR_INTEREST_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        setInterestMessage({
          type: "success",
          text:
            data.message ||
            "Interest recorded. The requester will be notified.",
        });
        // optionally mark request as 'I responded' in UI
        setRequests((prev) =>
          prev.map((r) =>
            r.id === request.id ? { ...r, _i_expressed: true } : r
          )
        );
      } else {
        setInterestMessage({
          type: "error",
          text: data.message || "Could not record interest. Try again.",
        });
      }
    } catch (err) {
      console.error("Error posting interest:", err);
      setInterestMessage({
        type: "error",
        text: "Server error while saving interest.",
      });
    } finally {
      setInterestLoadingId(null);
      // hide message after some time
      setTimeout(() => setInterestMessage(null), 5000);
    }
  };

  return (
    <div className="container py-5">
      <div className="col-md-8 mx-auto">
        <h2>Donor Dashboard</h2>

        <div className="card p-4 mb-4">
          <div className="mb-3">
            <label>City</label>
            <input
              className="form-control"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Your city (used to match requests)"
            />
          </div>

          <div className="mb-3">
            <label>Blood Group</label>
            <select
              className="form-select"
              value={bloodGroup}
              onChange={(e) => setBloodGroup(e.target.value)}
            >
              <option value="">Select</option>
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

          <div className="mb-3">
            <label>How much blood do you want to donate? (ml)</label>
            <input
              type="number"
              className="form-control"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <button className="btn btn-danger" onClick={saveDonorDetails}>
            Save & Go to Health Form
          </button>

          <hr />
          <Link to="/certificate">
            View Certificate (after successful donation)
          </Link>
        </div>

        {/* -------- Recipient Requests area -------- */}
        <div className="card p-4 shadow-sm">
          <h4>Requests needing your help</h4>
          <p className="text-muted">
            These are blood requests in <strong>{city || "your city"}</strong>{" "}
            for blood group <strong>{bloodGroup || "(any)"}</strong>.
          </p>

          {/* loading state */}
          {loadingRequests && <p className="text-muted">Loading requests...</p>}
          {requestsError && (
            <div className="alert alert-warning">{requestsError}</div>
          )}

          {!loadingRequests && requests.length === 0 && (
            <div className="text-muted">
              No matching requests at the moment.
            </div>
          )}

          {requests.map((r) => (
            <div key={r.id} className="card mb-3">
              <div className="card-body">
                <h5 className="card-title">
                  {r.requester_name || r.requester}
                </h5>
                <p className="mb-1">
                  <strong>City:</strong> {r.city} &nbsp;|&nbsp;{" "}
                  <strong>Blood group:</strong> {r.blood_group}
                </p>
                <p className="mb-1">
                  <strong>Units needed:</strong> {r.units_needed} &nbsp;|&nbsp;{" "}
                  <strong>Status:</strong>{" "}
                  {r.status || r.request_status || "OPEN"}
                </p>
                {r.hospital_name && (
                  <p className="mb-1">
                    <strong>Hospital:</strong> {r.hospital_name}
                  </p>
                )}
                {r.contact_phone && (
                  <p className="mb-1">
                    <strong>Contact:</strong> {r.contact_phone}
                  </p>
                )}
                <div className="d-flex justify-content-end">
                  {r._i_expressed ? (
                    <button className="btn btn-outline-secondary" disabled>
                      Interested ✔
                    </button>
                  ) : (
                    <button
                      className="btn btn-outline-danger"
                      onClick={() => handleExpressInterest(r)}
                      disabled={interestLoadingId === r.id}
                    >
                      {interestLoadingId === r.id
                        ? "Sending..."
                        : "I want to donate"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {interestMessage && (
            <div
              className={`alert mt-2 ${
                interestMessage.type === "success"
                  ? "alert-success"
                  : "alert-warning"
              }`}
            >
              {interestMessage.text}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DonorDashboard;
