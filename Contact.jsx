// src/pages/Contact.jsx
import { useEffect, useRef, useState } from "react";
import AnimatedSection from "../components/AnimatedSection.jsx";
import FaqAccordion from "../components/FaqAccordion";

import { useAuth } from "../context/AuthContext.jsx";
import RequireLoginNotice from "../components/RequireLoginNotice.jsx";
import emailjs from "@emailjs/browser";

/**
 * IMPORTANT:
 * - Install emailjs: npm install @emailjs/browser
 * - Replace the placeholders below with your real EmailJS service/template/public key.
 */

const EMAILJS_SERVICE_ID = "service_v95rmq8";
const EMAILJS_TEMPLATE_ID = "template_bhnv8gs";
const EMAILJS_PUBLIC_KEY = "czCDtxk2H-vZt1EJg";

// Your PHP endpoint to save messages
const SAVE_CONTACT_API = "http://localhost/bloodcare-api/save_contact.php";

// const faqs = [
//   "Is BloodCare a registered organization?",
//   "Is BloodCare a registered blood bank?",
//   "Can I reach the BloodCare office and help out?",
//   "How can I help in this noble cause?",
//   "How many employees does BloodCare have?",
//   "Where can you find FAQs about blood donation?",
//   "Does BloodCare work on anything else outside blood donation?",
// ];

const FAQ_ITEMS = [
  {
    question: "Is BloodCare a registered organization?",
    answer:
      "Yes — BloodCare is a registered non-profit-style initiative (demo). In a production site we’d show registration details here.",
  },
  {
    question: "Is BloodCare a registered blood bank?",
    answer:
      "No — we partner with registered blood banks for camps and collections. We do not operate our own blood bank.",
  },
  {
    question: "Can I reach the BloodCare office and help out?",
    answer:
      "Yes — volunteers are welcome. Please use the Join Us form to register as a volunteer and we'll get back to you.",
  },
  {
    question: "How can I help in this noble cause?",
    answer:
      "You can donate, volunteer, organize a camp, or spread awareness. See the 'Support', 'Join Us' and 'Organize a camp' pages for details.",
  },
  {
    question: "How many employees does BloodCare have?",
    answer:
      "BloodCare is primarily volunteer run (demo). Staffing numbers vary with our campaigns and partner hospitals.",
  },
  {
    question: "Where can you find FAQs about blood donation?",
    answer:
      "We include helpful resources on the Spread Awareness page and external official sources such as national blood transfusion councils.",
  },
  {
    question: "Does BloodCare work on anything else outside blood donation?",
    answer:
      "Currently we focus on blood donation and awareness. In the real project we may add related health awareness campaigns.",
  },
];


const Contact = () => {
  const { user } = useAuth();
  const formRef = useRef();

  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message }
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    message: "",
  });

  useEffect(() => {
    // If logged in and user info exists, prefill
    if (user) {
      setForm((prev) => ({
        ...prev,
        name: user.name || prev.name,
        email: user.email || prev.email,
      }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  // Send both: EmailJS (to your email) + save to PHP backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    // Basic validation
    if (!form.name || !form.email || !form.message) {
      setStatus({ type: "error", message: "Please fill all fields." });
      return;
    }

    setSending(true);

    // 1) EmailJS send
    let emailOK = false;
    try {
      // If you prefer to send via the form element (recommended by EmailJS),
      // the formRef must contain fields with matching names expected in your template.
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );
      emailOK = true;
    } catch (err) {
      console.error("EmailJS error:", err);
      emailOK = false;
    }

    // 2) Save to PHP backend
    try {
      const res = await fetch(SAVE_CONTACT_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          user_id: user?.id || null,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        // PHP save failed
        setStatus({
          type: "error",
          message:
            "Saved to email? " +
            (emailOK ? "Yes." : "No.") +
            " Could not save message to server: " +
            (data?.message || "Server error."),
        });
        setSending(false);
        return;
      }

      // Success both (or at least saved)
      setStatus({
        type: "success",
        message:
          (emailOK ? "Message emailed successfully. " : "Email failed, ") +
          "Message saved to server.",
      });

      // clear form
      setForm({
        name: user?.name || "",
        email: user?.email || "",
        message: "",
      });
      formRef.current && formRef.current.reset();
    } catch (err) {
      console.error("Save contact error:", err);
      setStatus({
        type: "error",
        message:
          (emailOK ? "Email ok. " : "Email failed. ") +
          "Failed to save message to server.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="container py-5">
      <AnimatedSection className="mb-4">
        <h1 className="mb-3">Contact Us</h1>
        <p className="lead">
          Have a question, want to organize a camp or collaborate? Reach out to
          us.
        </p>
      </AnimatedSection>

      <AnimatedSection className="mb-5">
        <div className="row g-4 mt-3">
          <div className="col-md-6">
            {!user ? (
              <RequireLoginNotice message="Please login to send a message." />
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="card p-4 shadow-sm"
              >
                <div className="mb-3">
                  <label className="form-label">Your Name</label>
                  <input
                    name="name" /* for EmailJS template variable user_name */
                    className="form-control"
                    value={form.name}
                    onChange={(e) => {
                      handleChange({
                        target: { name: "name", value: e.target.value },
                      });
                      // keep form field also updated for emailjs hidden mapping if necessary
                    }}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    name="email" /* for EmailJS template variable user_email */
                    type="email"
                    className="form-control"
                    value={form.email}
                    onChange={(e) => {
                      handleChange({
                        target: { name: "email", value: e.target.value },
                      });
                    }}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea
                    name="message" /* for EmailJS template variable user_message */
                    className="form-control"
                    rows="5"
                    value={form.message}
                    onChange={(e) => {
                      handleChange({
                        target: { name: "message", value: e.target.value },
                      });
                    }}
                    required
                  />
                </div>

                <button className="btn btn-danger w-100" disabled={sending}>
                  {sending ? "Sending..." : "Send Message"}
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
                  </div>
                )}
              </form>
            )}
          </div>

          {/* Right column: office + social links */}
          <div className="col-md-6">
            <h5>Our office</h5>
            <p className="mb-1">BloodCare Foundation</p>
            <p className="mb-1">Mumbai, Maharashtra, India</p>
            <p className="mb-1">Email: contact@bloodcare.org</p>
            <p className="mb-1">Helpline: +91-9876543210</p>

            <h5 className="mt-4">Follow us</h5>
            <div className="d-flex gap-3 fs-3 mt-2">
              <a
                href="#"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <i className="bi bi-instagram"></i>
              </a>
              <a
                href="#"
                target="_blank"
                rel="noreferrer"
                aria-label="X / Twitter"
              >
                <i className="bi bi-twitter"></i>
              </a>
              <a
                href="#"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <i className="bi bi-facebook"></i>
              </a>
              <a
                href="#"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* MAP */}
      <AnimatedSection className="mb-5">
        <div className="card shadow-sm">
          <div className="card-body p-0">
            <div className="ratio ratio-16x9">
              <iframe
                title="BloodCare location map"
                src="https://www.google.com/maps?q=Mumbai,+India&output=embed"
                style={{ border: 0 }}
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* FAQ-style boxes (replaces local messages table)
      <AnimatedSection>
        <h4 className="mb-3">Frequently Asked Questions</h4>

        <div className="row g-3">
          {faqs.map((q, idx) => (
            <div key={idx} className="col-md-6">
              <div className="card p-3 shadow-sm">
                <div className="d-flex justify-content-between align-items-center">
                  <div>{q}</div>
                  <div style={{ fontSize: "1.25rem", color: "#333" }}>›</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </AnimatedSection> */}

      {/* FAQ accordion replaces old "recent messages" list */}
      <div className="mt-5">
        <FaqAccordion items={FAQ_ITEMS} />
      </div>
    </div>
  );
};

export default Contact;
