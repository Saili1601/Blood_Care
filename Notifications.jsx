import { useState } from "react";
import { hospitalRequests } from "../data/hospitals.js";
import AnimatedSection from "../components/AnimatedSection.jsx";

const Notifications = () => {
  const [city, setCity] = useState("");
  const [urgency, setUrgency] = useState("");

  const filteredRequests = hospitalRequests.filter((req) => {
    const cityMatch = city
      ? req.city.toLowerCase().includes(city.toLowerCase())
      : true;
    const urgencyMatch = urgency ? req.urgency === urgency : true;
    return cityMatch && urgencyMatch;
  });

  return (
    <div className="container py-5">
      {/* HEADER */}
      <AnimatedSection className="mb-4">
        <h2 className="mb-2">Live Blood Requirement Alerts</h2>
        <p className="lead">
          These notifications help donors know where blood is urgently needed.
          If your blood group matches and you are eligible, please contact the
          hospital directly.
        </p>

        <div className="alert alert-warning small">
          ⚠ <strong>Note:</strong> This feature is for awareness only. Always
          verify the requirement with the hospital before traveling.
        </div>
      </AnimatedSection>

      {/* FILTERS */}
      <AnimatedSection className="mb-4">
        <form className="card shadow-sm p-3">
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Filter by City</label>
              <input
                type="text"
                placeholder="e.g. Mumbai"
                className="form-control"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Filter by Urgency</label>
              <select
                className="form-select"
                value={urgency}
                onChange={(e) => setUrgency(e.target.value)}
              >
                <option value="">Any</option>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>

            <div className="col-md-2 d-flex align-items-end">
              <button
                type="button"
                className="btn btn-outline-secondary w-100"
                onClick={() => {
                  setCity("");
                  setUrgency("");
                }}
              >
                Reset
              </button>
            </div>
          </div>
        </form>
      </AnimatedSection>

      {/* RESULTS COUNT */}
      <AnimatedSection>
        <h5 className="mb-3">
          Showing {filteredRequests.length} active request
          {filteredRequests.length !== 1 ? "s" : ""}
        </h5>
      </AnimatedSection>

      {/* REQUEST CARDS */}
      <AnimatedSection className="mb-5">
        {filteredRequests.length === 0 ? (
          <div className="alert alert-info">
            No matching requests found. Try widening your filters or checking
            nearby cities.
          </div>
        ) : (
          filteredRequests.map((req) => (
            <div key={req.id} className="card shadow-sm mb-3">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="card-title mb-0">{req.hospital}</h5>
                  <span
                    className={`badge px-3 py-2 ${
                      req.urgency === "High"
                        ? "bg-danger"
                        : req.urgency === "Medium"
                        ? "bg-warning text-dark"
                        : "bg-secondary"
                    }`}
                  >
                    {req.urgency} Priority
                  </span>
                </div>

                <hr />

                <p className="mb-1">
                  <strong>City:</strong> {req.city}
                </p>
                <p className="mb-1">
                  <strong>Required Blood Group:</strong> {req.bloodGroup}
                </p>
                <p className="mb-1">
                  <strong>Units Required:</strong> {req.units}
                </p>
                <p className="text-muted small mb-0">
                  Contact hospital directly for timings, donor instructions and
                  documentation. (Demo data)
                </p>
              </div>
            </div>
          ))
        )}
      </AnimatedSection>

      {/* EXTRA INFORMATION */}
      <AnimatedSection className="mt-5">
        <h4>How do notifications work?</h4>
        <ul>
          <li>
            Hospitals and blood banks submit verified blood requests with
            urgency.
          </li>
          <li>
            Donors registered with matching blood groups in the same city can be
            notified.
          </li>
          <li>
            Requests automatically disappear once marked fulfilled (future
            feature).
          </li>
          <li>
            Notifications can later be sent via email/SMS for emergency cases.
          </li>
        </ul>

        <p className="small text-muted">
          This functionality is simulated in demo mode using static data and can
          be connected to a backend for real hospital integration.
        </p>
      </AnimatedSection>
    </div>
  );
};

export default Notifications;
