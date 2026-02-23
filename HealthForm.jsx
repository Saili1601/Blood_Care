// src/pages/HealthForm.jsx
import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import AnimatedSection from "../components/AnimatedSection.jsx";

const HealthForm = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    weight: "",
    haemoglobin: "",
    disease: "no",
    infections: "no",
    generalHealth: "good",
  });
  const [result, setResult] = useState(null); // "eligible" | "not-eligible" | null
  const [detail, setDetail] = useState(null); // explanation string

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const weightVal = Number(form.weight);
    const hbVal = Number(form.haemoglobin);

    const weightOk = weightVal >= 50;
    const hbOk = hbVal >= 12.5;
    const noSeriousDisease = form.disease === "no";
    const noInfection = form.infections === "no";

    // Collect which criteria failed for better feedback
    const failedReasons = [];
    if (!weightOk) failedReasons.push("Weight should be at least 50 kg.");
    if (!hbOk) failedReasons.push("Haemoglobin should be at least 12.5 g/dL.");
    if (!noSeriousDisease)
      failedReasons.push(
        "You have mentioned a serious disease / are not sure – needs a doctor's approval."
      );
    if (!noInfection)
      failedReasons.push(
        "You have mentioned an active infection / are not sure – needs a doctor's approval."
      );

    if (weightOk && hbOk && noSeriousDisease && noInfection) {
      const donation = {
        id: Date.now(),
        userId: user?.id,
        name: user?.name,
        bloodGroup: user?.bloodGroup,
        amount: user?.donateAmount,
        date: new Date().toLocaleDateString(),
      };

      const donations = JSON.parse(localStorage.getItem("donations") || "[]");
      donations.push(donation);
      localStorage.setItem("donations", JSON.stringify(donations));
      localStorage.setItem("lastDonationId", donation.id);

      setDetail(
        "All key criteria are within safe limits. Final eligibility is always confirmed by the doctor at the blood bank."
      );
      setResult("eligible");

      setTimeout(() => navigate("/certificate"), 1500);
    } else {
      setResult("not-eligible");
      setDetail(
        failedReasons.length
          ? failedReasons.join(" ")
          : "Based on your answers, we recommend consulting a doctor before donating."
      );
    }
  };

  if (!user) {
    return (
      <div className="container py-5">
        <p>
          Please <strong>login as a donor</strong> before filling the health
          form.
        </p>
      </div>
    );
  }

  return (
    <div className="container py-5 col-md-8">
      <AnimatedSection className="mb-4">
        <h2 className="mb-2">Pre-donation Health Check</h2>
        <p className="text-muted">
          This form is inspired by standard blood donation eligibility
          questions. It gives you an approximate idea if you may be eligible.
          Final decision is always taken by the doctor / medical officer at the
          blood bank.
        </p>
      </AnimatedSection>

      <AnimatedSection>
        <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
          <div className="mb-3">
            <label className="form-label">Weight (kg)</label>
            <input
              name="weight"
              type="number"
              className="form-control"
              value={form.weight}
              onChange={handleChange}
              required
              min="30"
            />
            <small className="text-muted">
              Most guidelines require at least <strong>50 kg</strong>.
            </small>
          </div>

          <div className="mb-3">
            <label className="form-label">Haemoglobin level (g/dL)</label>
            <input
              name="haemoglobin"
              type="number"
              className="form-control"
              value={form.haemoglobin}
              onChange={handleChange}
              required
              step="0.1"
            />
            <small className="text-muted">
              Typical requirement is at least <strong>12.5 g/dL</strong> for
              whole blood donation.
            </small>
          </div>

          <div className="mb-3">
            <label className="form-label">Any serious disease?</label>
            <select
              name="disease"
              className="form-select"
              value={form.disease}
              onChange={handleChange}
            >
              <option value="no">No</option>
              <option value="yes">Yes / not sure</option>
            </select>
            <small className="text-muted">
              Serious heart, lung, liver, kidney disease, cancer, etc. usually
              make a person ineligible.
            </small>
          </div>

          <div className="mb-3">
            <label className="form-label">Any active infection?</label>
            <select
              name="infections"
              className="form-select"
              value={form.infections}
              onChange={handleChange}
            >
              <option value="no">No</option>
              <option value="yes">Yes / not sure</option>
            </select>
            <small className="text-muted">
              Fever, COVID, jaundice, serious skin infections or recent
              high-risk infections usually require waiting before donating.
            </small>
          </div>

          <div className="mb-3">
            <label className="form-label">General health today</label>
            <select
              name="generalHealth"
              className="form-select"
              value={form.generalHealth}
              onChange={handleChange}
            >
              <option value="good">Good</option>
              <option value="average">Average</option>
              <option value="poor">Poor</option>
            </select>
          </div>

          <button className="btn btn-danger">Check eligibility</button>
        </form>
      </AnimatedSection>

      {/* RESULT MESSAGE */}
      {result === "eligible" && (
        <AnimatedSection className="mt-3">
          <div className="alert alert-success">
            ✅ You are likely <strong>eligible</strong> to donate blood based on
            this form. Thank you for your willingness to donate! Redirecting to
            your certificate…
            {detail && <p className="mt-2 mb-0 small text-muted">{detail}</p>}
          </div>
        </AnimatedSection>
      )}

      {result === "not-eligible" && (
        <AnimatedSection className="mt-3">
          <div className="alert alert-warning">
            ⚠ Based on your answers, you may <strong>not be eligible</strong> to
            donate today.
            {detail && (
              <p className="mt-2 mb-0 small">
                <strong>Reason(s):</strong> {detail}
              </p>
            )}
            <p className="mt-2 mb-0 small text-muted">
              This tool is only for awareness. Please consult a doctor or blood
              bank medical officer for a final decision.
            </p>
          </div>
        </AnimatedSection>
      )}
    </div>
  );
};

export default HealthForm;
