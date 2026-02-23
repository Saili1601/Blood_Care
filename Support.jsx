// src/pages/Support.jsx
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Support = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const scrollToDonationOptions = () => {
    const section = document.getElementById("donation-options");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleDonateOnline = () => {
    if (!user) {
      // force login first
      navigate("/login");
      return;
    }
    // go to dedicated donation page
    navigate("/donate");
  };

  const handleContactClick = () => {
    navigate("/contact");
  };

  return (
    <div className="support-page">
      {/* 1. HERO */}
      <section className="support-hero">
        <div className="support-hero-content">
          <h1>You can make a difference</h1>
          <p>
            BloodCare is a non-profit style initiative. Your contribution helps
            us organize blood donation drives, spread awareness and support
            patients in critical need. With every contribution, you help save a
            life.
          </p>
          <button
            type="button"
            className="donate-btn"
            onClick={scrollToDonationOptions}
          >
            Donate Now, Save Lives ❤️
          </button>
          <p className="secure-note">
            You will be directed to a secure donation page with a UPI/QR.
          </p>
        </div>
      </section>

      {/* 2. Each rupee we receive… */}
      <section className="support-uses-section py-5">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-md-6">
              <h2 className="mb-4">Each rupee we receive, helps us to</h2>
              <ul className="support-checklist">
                <li>
                  <span>✔</span> Conduct safe blood donation camps with verified
                  hospitals and blood banks.
                </li>
                <li>
                  <span>✔</span> Reduce last-minute blood shortages by building
                  a strong donor network.
                </li>
                <li>
                  <span>✔</span> Motivate first-time donors through awareness
                  talks, posters and social media campaigns.
                </li>
                <li>
                  <span>✔</span> Maintain and improve the BloodCare website and
                  future mobile app.
                </li>
                <li>
                  <span>✔</span> Train student volunteers and campus ambassadors
                  to run local drives.
                </li>
                <li>
                  <span>✔</span> Build a long-term movement where donating blood
                  becomes a habit.
                </li>
              </ul>
            </div>

            <div className="col-md-6 text-center">
              <div className="support-image-wrapper">
                <img
                  src="/images/support-collage.jpg"
                  alt="Blood donation awareness illustration"
                />
              </div>
              <p className="small text-muted mt-2">
                A campaign-style illustration representing donors and volunteers
                working together. 
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How can you donate? */}
      <section id="donation-options" className="donation-section">
        <div className="container">
          <h2 className="text-center mb-3 text-white">How can you donate ?</h2>
          <p className="donation-subtitle text-center text-white">
            All contributions made to BloodCare are eligible for tax deduction
            as per the 80G section of the Income Tax Act, 1961.
          </p>

          <div className="donation-cards">
            <div className="donation-box">
              <div>
                <h3>Online Payment</h3>
                <p>
                  Collaborate with colleges, corporates or communities and
                  support blood donation camps end-to-end. Donors and well
                  wishers can contribute securely through online payment.
                </p>
              </div>
              <button
                type="button"
                className="primary-btn"
                onClick={handleDonateOnline}
              >
                Donate Online ❤️
              </button>
            </div>

            <div className="donation-box">
              <div>
                <h3>Cheque / Bank Transfer</h3>
                <p>
                  <strong>Account Name:</strong> BloodCare Foundation
                </p>
                <p>
                  <strong>Account Number:</strong> 000000000000
                </p>
                <p>
                  <strong>IFSC:</strong> ABCD0123456
                </p>
                <p className="small">
                  After making a transfer, supporters can share details via
                  email for receipt and acknowledgement.
                </p>
              </div>
              <button
                type="button"
                className="outline-btn"
                onClick={handleContactClick}
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Support;
