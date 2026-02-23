// src/pages/JoinUs.jsx
import { useState } from "react";
import AnimatedSection from "../components/AnimatedSection.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import RequireLoginNotice from "../components/RequireLoginNotice.jsx";

const JoinUs = () => {
  const { user } = useAuth();

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    city: "",
    role: "volunteer", // example: volunteer/partner
    message: "",
  });

  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    if (!user) {
      setStatus({ type: "error", message: "Please login to join us." });
      return;
    }

    // small client-side validation
    if (!form.name || !form.email) {
      setStatus({ type: "error", message: "Please provide name and email." });
      return;
    }

    setSending(true);

    try {
      const payload = {
        user_id: user?.id || null, // send user id so backend can link request to user
        name: form.name,
        email: form.email,
        phone: form.phone,
        city: form.city,
        role: form.role,
        message: form.message,
      };

      const res = await fetch("http://localhost/bloodcare-api/save_join.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      // try parse JSON (some server errors might return HTML)
      const text = await res.text();
      let data = {};
      try {
        data = JSON.parse(text);
      } catch (err) {
        // non-JSON reply — keep text around for debugging
        console.error("Non-JSON response from save_join.php:", text);
      }

      if (res.ok && data.success) {
        setStatus({
          type: "success",
          message: data.message || "Request sent.",
        });
        setForm({
          name: user?.name || "",
          email: user?.email || "",
          phone: "",
          city: "",
          role: "volunteer",
          message: "",
        });
      } else {
        // show server-provided message (if any) or fallback
        const msg =
          (data && data.message) ||
          `Server returned ${res.status}. Check backend logs.`;
        setStatus({ type: "error", message: msg });
      }
    } catch (err) {
      console.error("Network / fetch error:", err);
      setStatus({
        type: "error",
        message: "Network or server error when submitting. Check console.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="container py-5">
      <AnimatedSection className="mb-4">
        <h1 className="mb-3">Join Us</h1>
        <p className="lead">
          Become a volunteer or partner — fill the form to connect with us.
        </p>
      </AnimatedSection>

      <AnimatedSection>
        {!user ? (
          <RequireLoginNotice message="Please login to join or volunteer with BloodCare." />
        ) : (
          <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Full Name</label>
                <input
                  name="name"
                  className="form-control"
                  value={form.name}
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
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">City</label>
                <input
                  name="city"
                  className="form-control"
                  value={form.city}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">I want to join as</label>
                <select
                  name="role"
                  className="form-select"
                  value={form.role}
                  onChange={handleChange}
                >
                  <option value="volunteer">Volunteer</option>
                  <option value="partner">Partner / Organization</option>
                </select>
              </div>

              <div className="col-12">
                <label className="form-label">Tell us more</label>
                <textarea
                  name="message"
                  className="form-control"
                  rows="4"
                  value={form.message}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="mt-3">
              <button className="btn btn-danger" disabled={sending}>
                {sending ? "Sending..." : "Send join request"}
              </button>
            </div>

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

export default JoinUs;
