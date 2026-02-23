// src/pages/AdminDonations.jsx
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const GET_DONATIONS_API = "http://localhost/bloodcare-api/get_donations.php";
const UPDATE_DONATION_API =
  "http://localhost/bloodcare-api/update_donation_status.php";

const AdminDonations = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState("");
  const [error, setError] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  // simple access check (front-end only, demo)
  if (!user) {
    return (
      <div className="container py-5">
        <h2>Admin – Donations</h2>
        <p>You must be logged in to view this page.</p>
        <button className="btn btn-danger" onClick={() => navigate("/login")}>
          Go to Login
        </button>
      </div>
    );
  }

  // if you have roles in your app:
  // if (user.role !== "admin") { ... }

  const fetchDonations = async () => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams();
      if (statusFilter) params.append("status", statusFilter);
      params.append("limit", "100");

      const res = await fetch(`${GET_DONATIONS_API}?${params.toString()}`);
      const data = await res.json();

      if (res.ok && data.success) {
        setDonations(data.data || []);
      } else {
        setError(data.message || "Unable to load donations.");
      }
    } catch (err) {
      console.error(err);
      setError("Server error while loading donations.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const handleStatusChange = async (id, newStatus) => {
    if (!window.confirm(`Mark donation #${id} as ${newStatus}?`)) return;

    try {
      setUpdatingId(id);
      const res = await fetch(UPDATE_DONATION_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        // update in local state
        setDonations((prev) =>
          prev.map((d) => (d.id === id ? { ...d, status: newStatus } : d))
        );
      } else {
        alert(data.message || "Failed to update donation.");
      }
    } catch (err) {
      console.error(err);
      alert("Server error while updating donation.");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="container py-5">
      <h2 className="mb-3">Admin – Donations</h2>
      <p className="text-muted">
        This page shows all donation pledges saved from the Support → Donate
        flow. You can mark a donation as CONFIRMED after checking your UPI /
        bank records.
      </p>

      <div className="d-flex align-items-center mb-3 gap-2">
        <label className="form-label mb-0 me-2">Filter by status:</label>
        <select
          className="form-select"
          style={{ maxWidth: "200px" }}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All</option>
          <option value="PENDING">PENDING</option>
          <option value="CONFIRMED">CONFIRMED</option>
        </select>
        <button
          className="btn btn-outline-secondary ms-2"
          onClick={fetchDonations}
          disabled={loading}
        >
          Refresh
        </button>
      </div>

      {error && <div className="alert alert-warning">{error}</div>}

      {loading && donations.length === 0 && <p>Loading...</p>}

      {donations.length === 0 && !loading && !error && (
        <p className="text-muted">No donations found.</p>
      )}

      {donations.length > 0 && (
        <div className="table-responsive">
          <table className="table table-sm align-middle">
            <thead>
              <tr>
                <th>ID</th>
                <th>Donor</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Amount (₹)</th>
                <th>Status</th>
                <th>Created at</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {donations.map((d) => (
                <tr key={d.id}>
                  <td>{d.id}</td>
                  <td>{d.name}</td>
                  <td>{d.email}</td>
                  <td>{d.phone || "-"}</td>
                  <td>{d.amount}</td>
                  <td>
                    <span
                      className={
                        d.status === "CONFIRMED"
                          ? "badge bg-success"
                          : "badge bg-warning text-dark"
                      }
                    >
                      {d.status}
                    </span>
                  </td>
                  <td className="small">{d.created_at}</td>
                  <td>
                    {d.status === "PENDING" ? (
                      <button
                        className="btn btn-sm btn-outline-success"
                        disabled={updatingId === d.id}
                        onClick={() => handleStatusChange(d.id, "CONFIRMED")}
                      >
                        {updatingId === d.id ? "Updating..." : "Mark confirmed"}
                      </button>
                    ) : (
                      <button
                        className="btn btn-sm btn-outline-secondary"
                        disabled={updatingId === d.id}
                        onClick={() => handleStatusChange(d.id, "PENDING")}
                      >
                        {updatingId === d.id ? "Updating..." : "Mark pending"}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminDonations;
