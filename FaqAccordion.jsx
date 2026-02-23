// src/components/FaqAccordion.jsx
import React, { useState } from "react";
import "./FaqAccordion.css"; // optional: for arrow rotate and minor spacing

const FaqAccordion = ({ items = [] }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  };

  return (
    <div className="faq-accordion">
      <h2 className="mb-4">Frequently Asked Questions</h2>
      <div className="row g-3">
        {items.map((it, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={i} className="col-12 col-md-6">
              <div
                className="faq-card card p-3"
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggle(i);
                  }
                }}
              >
                <div
                  className="d-flex justify-content-between align-items-center"
                  onClick={() => toggle(i)}
                  style={{ cursor: "pointer" }}
                >
                  <div className="faq-question">{it.question}</div>
                  <div
                    className={`faq-arrow ms-3 ${isOpen ? "open" : ""}`}
                    aria-hidden="true"
                  >
                    {/* simple chevron */}
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9 6L15 12L9 18"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>

                {isOpen && (
                  <div className="faq-answer mt-3 text-muted">{it.answer}</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FaqAccordion;
