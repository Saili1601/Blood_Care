// src/pages/Home.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

import AnimatedSection from "../components/AnimatedSection.jsx";
import ImpactSection from "../components/ImpactSection.jsx"; // <-- added
import { useAuth } from "../context/AuthContext.jsx";

const testimonials = [
  {
    id: 1,
    quote:
      "During a family emergency, it was very hard to find blood on short notice. BloodCare made it easier to see which hospitals were accepting donors.",
    name: "Rohan (Mumbai)",
    role: "Relative of patient",
  },
  {
    id: 2,
    quote:
      "We used BloodCare during our college blood donation drive. It helped motivate many first-time donors.",
    name: "Priya (Pune)",
    role: "Camp organizer",
  },
  {
    id: 3,
    quote:
      "As a regular donor, I like how BloodCare keeps a record of my donations and generates certificates.",
    name: "Amit (Vasai)",
    role: "Regular donor",
  },
];

const Home = () => {
  const { user } = useAuth();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const donatePath = user ? "/donor" : "/register";
  const needBloodPath = user ? "/recipient" : "/login";

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const activeTestimonial = testimonials[currentTestimonial];

  return (
    <>
      {/* HERO */}
      <section className="home-hero">
        <div className="container h-100">
          <div className="row align-items-center h-100">
            <div className="col-md-6">
              <div className="hero-text animate-slide-up">
                <h1>One Donation. Many Lives.</h1>
                <p>
                  BloodCare connects donors, hospitals and patients in real
                  time, so that no one has to search alone for blood in an
                  emergency.
                </p>
                <div className="d-flex flex-wrap gap-2">
                  <Link to={donatePath} className="btn btn-danger btn-lg">
                    I want to donate
                  </Link>
                  <Link
                    to={needBloodPath}
                    className="btn btn-outline-light btn-lg border-2"
                  >
                    I need blood
                  </Link>
                </div>
                <p className="mt-3 small text-light-50">
                  Donate Blood. Donate for a cause.
                </p>
              </div>
            </div>

            <div className="col-md-6 text-center mt-4 mt-md-0">
              <div className="hero-img-wrapper animate-float">
                <img
                  src="/images/hero-donate.jpg"
                  alt="Blood donation"
                  className="img-fluid rounded shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SIMPLE STATS */}
      <AnimatedSection>
        <section className="py-5 bg-light">
          <div className="container">
            <div className="row g-4 text-center">
              <div className="col-md-4">
                <h3>500+</h3>
                <p>Registered donors</p>
              </div>
              <div className="col-md-4">
                <h3>150+</h3>
                <p>Requests matched</p>
              </div>
              <div className="col-md-4">
                <h3>25+</h3>
                <p>Partner hospitals</p>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* OUR IMPACT - ANIMATED COUNTERS */}
      <AnimatedSection>
        <ImpactSection />
      </AnimatedSection>

      {/* HOW IT WORKS */}
      <AnimatedSection>
        <section className="py-5">
          <div className="container">
            <h2 className="text-center mb-4">How it works</h2>
            <div className="row g-4">
              <div className="col-md-4">
                <h5>1. Register</h5>
                <p>Create a donor or recipient account.</p>
              </div>
              <div className="col-md-4">
                <h5>2. Match & Notify</h5>
                <p>Matching donors get notified instantly.</p>
              </div>
              <div className="col-md-4">
                <h5>3. Donate & Get Certificate</h5>
                <p>Donate at hospital and download your certificate.</p>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* TESTIMONIALS – back to old layout */}
      <AnimatedSection>
        <section className="py-5 testimonial-section">
          <div className="container text-center">
            <h2 className="mb-4">What People Say</h2>

            <p className="testimonial-quote mx-auto">
              “{activeTestimonial.quote}”
            </p>

            <p className="testimonial-name mt-3">{activeTestimonial.name}</p>

            <p className="testimonial-role small text-muted">
              {activeTestimonial.role}
            </p>

            <div className="d-flex justify-content-center align-items-center gap-4 mt-4">
              <button
                type="button"
                className="btn btn-outline-danger rounded-circle testimonial-nav"
                onClick={prevTestimonial}
              >
                ‹
              </button>
              <button
                type="button"
                className="btn btn-outline-danger rounded-circle testimonial-nav"
                onClick={nextTestimonial}
              >
                ›
              </button>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* CTA */}
      <AnimatedSection>
        <section className="py-4 bg-danger text-white text-center">
          <div className="container">
            <h4>Ready to become a lifesaver?</h4>
            <Link to={donatePath} className="btn btn-light me-2">
              Become a donor
            </Link>
            <Link to="/support" className="btn btn-outline-light">
              Support our work
            </Link>
          </div>
        </section>
      </AnimatedSection>
    </>
  );
};

export default Home;
