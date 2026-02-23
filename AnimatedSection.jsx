// src/components/AnimatedSection.jsx
import { useEffect, useRef, useState } from "react";

const AnimatedSection = ({ children, className = "" }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={`reveal-section ${
        visible ? "reveal-visible" : ""
      } ${className}`}
    >
      {children}
    </section>
  );
};

export default AnimatedSection;
