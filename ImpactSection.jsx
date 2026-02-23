// src/components/ImpactSection.jsx
import { useEffect, useRef, useState } from "react";

function ImpactCounter({ target, label, duration = 1500, suffix = "+" }) {
  const [value, setValue] = useState(0);
  const [start, setStart] = useState(false);
  const ref = useRef(null);

  // Start animation when the element becomes visible
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // If browser doesn’t support IntersectionObserver, just start immediately
    if (typeof IntersectionObserver === "undefined") {
      setStart(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStart(true);
            observer.disconnect(); // run only once
          }
        });
      },
      {
        threshold: 0.3, // 30% visible
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // Count-up animation
  useEffect(() => {
    if (!start) return;

    let startTimestamp = null;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const current = Math.floor(progress * target);
      setValue(current);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [start, target, duration]);

  return (
    <div ref={ref} className="impact-stat text-center">
      <h2 className="impact-number">
        {value.toLocaleString()}
        {suffix}
      </h2>
      <p className="impact-label">{label}</p>
    </div>
  );
}

const ImpactSection = () => {
  return (
    <section className="impact-section py-5">
      <div className="container text-center">
        <h2 className="mb-4">Our Impact</h2>

        <div className="row g-4 justify-content-center">
          <div className="col-md-4">
            <ImpactCounter target={12500} label="Blood units collected" />
          </div>
          <div className="col-md-4">
            <ImpactCounter target={38000} label="Lives touched" />
          </div>
          <div className="col-md-4">
            <ImpactCounter target={75} label="Camps organized" />
          </div>
        </div>

        <p className="impact-note mt-4">
          Your birthday can be someone else&apos;s special day as well. Make
          your birthday memorable by giving someone the &quot;Gift of
          Life&quot;.
        </p>
      </div>
    </section>
  );
};

export default ImpactSection;
