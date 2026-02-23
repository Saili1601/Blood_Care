// src/pages/OrganizeCamp.jsx
import { useState } from "react";
import AnimatedSection from "../components/AnimatedSection.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import RequireLoginNotice from "../components/RequireLoginNotice.jsx";

const OrganizeCamp = () => {
  const { user } = useAuth();

  const [form, setForm] = useState({
    organisation: "",
    contactPerson: "",
    email: "",
    phone: "",
    city: "",
    expectedDonors: "",
    preferredDate: "",
    notes: "",
  });

  const [status, setStatus] = useState(null); // { type: "success" | "error", message: string }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    if (!user) {
      setStatus({
        type: "error",
        message: "Please login to submit a camp request.",
      });
      return;
    }

    try {
      // point to your real PHP endpoint
      const res = await fetch(
        "http://localhost/bloodcare-api/camp-request.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        setStatus({
          type: "success",
          message: data.message || "Camp request submitted successfully.",
        });
        setForm({
          organisation: "",
          contactPerson: "",
          email: "",
          phone: "",
          city: "",
          expectedDonors: "",
          preferredDate: "",
          notes: "",
        });
      } else {
        setStatus({
          type: "error",
          message:
            data.message ||
            "Unable to submit the request right now. Please try again later.",
        });
      }
    } catch (err) {
      console.error(err);
      setStatus({
        type: "error",
        message: "Server error. Make sure your PHP backend is running.",
      });
    }
  };

  return (
    <div className="container py-5 organize-page">
      {/* HEADER */}
      <AnimatedSection className="mb-4">
        <h1 className="mb-3">Organize a Blood Donation Camp</h1>
        <p className="lead">
          Colleges, companies, societies and NGOs can partner with BloodCare to
          conduct safe and impactful blood donation camps.
        </p>
      </AnimatedSection>

      {/* SECTION 1 */}
      <AnimatedSection className="mb-5">
        <div className="row g-4 align-items-center">
          <div className="col-md-6">
            <img
              src="/images/camp-bus.jpg"
              alt="Blood donation bus"
              className="img-fluid rounded shadow"
            />
          </div>
          <div className="col-md-6">
            <h2>What are Blood Donation Camps?</h2>
            <p>
              Rather than every donor travelling to the hospital, a blood
              donation camp brings the hospital team to your campus or office.
              We collaborate with recognised blood banks that bring their own
              doctors, staff and equipment so that the camp is properly
              supervised.
            </p>
            <p>
              Camps can be organized in a common hall, auditorium or by using a
              blood donation bus. Your role is to provide a clean, ventilated
              space and help with awareness &amp; registrations — we help with
              the rest.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* SECTION 2 */}
      <AnimatedSection className="mb-5">
        <div className="row g-4 align-items-center">
          <div className="col-md-6 order-md-1 order-2">
            <h2>How we make them different</h2>
            <p>
              We don&apos;t just conduct a camp – we try to make every donor
              feel special. A good camp has energy, information and a sense of
              celebration.
            </p>
            <ul>
              <li>Pre-camp awareness talks and myth-busting sessions.</li>
              <li>
                Themed events – for example, birthday or fest-based blood
                drives.
              </li>
              <li>
                Proper donor flow so the process is smooth, quick and safe.
              </li>
              <li>
                Post-donation gratitude messages and digital certificates for
                all donors.
              </li>
            </ul>
          </div>
          <div className="col-md-6 order-md-2 order-1">
            <img
              src="/images/camp-donors.jpg"
              alt="Happy blood donors"
              className="img-fluid rounded shadow"
            />
          </div>
        </div>
      </AnimatedSection>

      {/* SECTION 3 – PAST COLLABORATORS */}
      <AnimatedSection className="mb-5">
        <div className="text-center">
          <h2 className="mb-4">Some of Our Past Collaborators</h2>
        </div>

        <div className="row g-4 justify-content-center">
          {[
            "hdfc",
            "bain",
            "myhq",
            "dlf",
            "vodafone",
            "sabic",
            "lt",
            "everest",
            "snapdeal",
            "oyo",
          ].map((logo) => (
            <div
              key={logo}
              className="col-6 col-sm-4 col-md-3 col-lg-2 d-flex justify-content-center"
            >
              <div className="partner-logo-card">
                <img
                  src={`/images/logos/${logo}.png`}
                  alt={`${logo} logo`}
                  className="img-fluid partner-logo"
                />
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-muted small mt-3">
          Collaborate with us. Save Lives.
        </p>
      </AnimatedSection>

      {/* SECTION 4 – CAMP REQUEST FORM */}
      <AnimatedSection className="mb-4">
        <h2 className="mb-3">Request a Blood Donation Camp</h2>
        <p>
          Fill this form and our team will get in touch with you to plan the
          camp in detail.
        </p>

        {!user ? (
          <RequireLoginNotice message="Please login to request a camp." />
        ) : (
          <form
            onSubmit={handleSubmit}
            className="card p-4 shadow-sm camp-form"
          >
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Organisation / Institute</label>
                <input
                  name="organisation"
                  className="form-control"
                  value={form.organisation}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Contact Person</label>
                <input
                  name="contactPerson"
                  className="form-control"
                  value={form.contactPerson}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Phone</label>
                <input
                  name="phone"
                  className="form-control"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">City</label>
                <input
                  name="city"
                  className="form-control"
                  value={form.city}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Expected donors</label>
                <input
                  name="expectedDonors"
                  className="form-control"
                  value={form.expectedDonors}
                  onChange={handleChange}
                  placeholder="e.g. 50–100"
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Preferred date</label>
                <input
                  type="date"
                  name="preferredDate"
                  className="form-control"
                  value={form.preferredDate}
                  onChange={handleChange}
                />
              </div>

              <div className="col-12">
                <label className="form-label">Additional notes</label>
                <textarea
                  name="notes"
                  className="form-control"
                  rows="3"
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Any special requirements, timing, venue details, etc."
                />
              </div>
            </div>

            <button type="submit" className="btn btn-danger mt-3">
              Submit camp request
            </button>

            {status && (
              <div
                className={`alert mt-3 ${
                  status.type === "success" ? "alert-success" : "alert-warning"
                }`}
              >
                {status.message}
              </div>
            )}
          </form>
        )}
      </AnimatedSection>
    </div>
  );
};

export default OrganizeCamp;
