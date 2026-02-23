// src/pages/DonationPage.jsx
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const DONATION_API = "http://localhost/bloodcare-api/save_donation.php";

const DonationPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    amount: "",
    pan: "",
    address: "",
    reference: "",
  });

  const [saving, setSaving] = useState(false);
  const [step, setStep] = useState(1); // 1 = form, 2 = QR
  const [status, setStatus] = useState(null); // { type, message }
  const [donationId, setDonationId] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    if (!form.name || !form.email || !form.amount) {
      setStatus({
        type: "error",
        message: "Please fill name, email and donation amount.",
      });
      return;
    }

    try {
      setSaving(true);

      const payload = {
        ...form,
        amount: parseFloat(form.amount),
        user_id: user?.id || "",
      };

      const res = await fetch(DONATION_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setDonationId(data.donation_id);
        setStatus({
          type: "success",
          message:
            "Donation pledge saved. Step 2: scan the QR code and complete payment.",
        });
        setStep(2);
      } else {
        setStatus({
          type: "error",
          message:
            data.message ||
            "Could not save donation right now. Please try again later.",
        });
      }
    } catch (err) {
      console.error(err);
      setStatus({
        type: "error",
        message: "Server error while saving donation.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleBack = () => {
    navigate("/support");
  };

  return (
    <div className="container py-5">
      <button type="button" className="btn btn-link mb-3" onClick={handleBack}>
        ← Back to Support page
      </button>

      <div className="row g-4">
        {/* LEFT: Info & form */}
        <div className="col-md-6">
          <h1 className="mb-3">Help us Save Lives!</h1>
          <p className="text-muted">
            Your contribution helps us organize blood donation camps, awareness
            campaigns and support patients in critical need.
          </p>

          <div className="card shadow-sm mt-3">
            <div className="card-body">
              <h4 className="mb-3">Payment Details</h4>

              <form onSubmit={handleSubmit} className="donation-form">
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input
                    className="form-control"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Phone</label>
                  <input
                    className="form-control"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Donation Amount (₹)</label>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    className="form-control"
                    name="amount"
                    value={form.amount}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">PAN (optional)</label>
                  <input
                    className="form-control"
                    name="pan"
                    value={form.pan}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Address (optional)</label>
                  <input
                    className="form-control"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Reference / Note (optional)
                  </label>
                  <input
                    className="form-control"
                    name="reference"
                    value={form.reference}
                    onChange={handleChange}
                    placeholder="e.g. Birthday, CSR, in memory of..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-danger w-100"
                  disabled={saving}
                >
                  {saving ? "Saving..." : `Pay ₹${form.amount || "0"}`}
                </button>

                {status && (
                  <div
                    className={`alert mt-3 ${
                      status.type === "success"
                        ? "alert-success"
                        : "alert-warning"
                    }`}
                  >
                    {status.message}
                    {status.type === "success" && donationId && (
                      <span className="d-block small mt-1">
                        Your donation ID (demo): <strong>{donationId}</strong>
                      </span>
                    )}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* RIGHT: QR step */}
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body text-center">
              <h4 className="mb-3">Step 2: Scan & Pay via UPI</h4>
              <p className="text-muted small">
                After submitting the form, scan this QR using any UPI app
                (PhonePe, Google Pay, Paytm, etc.) and complete the payment.
              </p>

              <div className="d-flex justify-content-center mb-3">
                <img
                  src="/images/donation-qr.png"
                  alt="UPI QR for donation"
                  className="img-fluid"
                  style={{ maxWidth: "260px" }}
                />
              </div>

              <p className="small mb-1">
                <strong>Supported:</strong> UPI, cards, netbanking (via your UPI
                app).
              </p>
              <p className="small text-muted">
                <b>Terms & Conditions</b>: You agree to share information entered on
                this page with BloodCare Foundation (owner of this page) and
                details, adhering to applicable laws.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonationPage;
