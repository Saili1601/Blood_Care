// src/pages/SpreadAwareness.jsx
import AnimatedSection from "../components/AnimatedSection.jsx";

const SpreadAwareness = () => {
  return (
    <div className="container py-5">
      {/* HERO ROW */}
      <AnimatedSection className="mb-5">
        <div className="row g-4 align-items-center">
          <div className="col-md-6">
            <h1>Spread Awareness</h1>
            <p className="lead">
              The biggest reason for shortage of blood is not lack of donors,
              but lack of awareness. Most eligible people have never donated
              even once.
            </p>
            <p>
              By talking about blood donation in a simple and correct way, you
              can motivate friends, classmates, colleagues and family members to
              become regular donors.
            </p>
          </div>
          <div className="col-md-6 text-center">
            <img
              src="/images/awareness.jpg"
              alt="Awareness session"
              className="img-fluid rounded shadow"
            />
          </div>
        </div>
      </AnimatedSection>

      {/* WHAT YOU CAN DO */}
      <AnimatedSection className="mb-5">
        <h2>What you can do</h2>
        <p>
          You don’t have to be a doctor or NGO founder to spread awareness.
          Small and consistent actions are enough to create a big impact.
        </p>
        <ul>
          <li>
            Share verified information about eligibility – age, weight,
            haemoglobin, gap between donations.
          </li>
          <li>
            Conduct short talks in your college, office or society about blood
            donation myths vs facts.
          </li>
          <li>
            Use social media to highlight urgent hospital requests (without
            sharing patient identity or sensitive information).
          </li>
          <li>
            Encourage first-time donors by going with them to the blood bank and
            supporting them during the process.
          </li>
        </ul>
        <p className="mt-3">
         You dont need to be a doctor to be a hero, just donate your blood!
        </p>
      </AnimatedSection>

      {/* MYTHS VS FACTS */}
      <AnimatedSection className="mb-5">
        <h2 className="mb-3">Common myths vs facts</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5>Myth 1: “I will become very weak.”</h5>
                <p className="mb-1">
                  <strong>Fact:</strong> The body replaces the donated blood
                  volume within 24–48 hours.
                </p>
                <p className="mb-0">
                  If you are healthy and meet the criteria, you can donate
                  safely. Rest well and drink fluids after donation.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5>Myth 2: “I can catch infections from donating.”</h5>
                <p className="mb-1">
                  <strong>Fact:</strong> Needles and blood bags are single-use
                  and sterile.
                </p>
                <p className="mb-0">
                  They are discarded after each donation. You cannot “catch”
                  infections from the donation process itself.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5>Myth 3: “I don’t have time.”</h5>
                <p className="mb-1">
                  <strong>Fact:</strong> The actual blood donation usually takes
                  8–10 minutes.
                </p>
                <p className="mb-0">
                  Including form filling and rest, the whole process is often
                  done within 45–60 minutes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* SOCIAL MEDIA + EVENTS */}
      <AnimatedSection className="mb-5">
        <h2 className="mb-3">Use social media and events</h2>
        <div className="row g-4">
          <div className="col-md-6">
            <h5>Social media ideas</h5>
            <ul>
              <li>Share simple posts explaining who can donate blood.</li>
              <li>Post thank-you stories of donors (with their permission).</li>
              <li>
                Share upcoming camp dates and locations to increase
                participation.
              </li>
              <li>
                Repost verified information from recognized blood banks and
                NGOs.
              </li>
            </ul>
          </div>
          <div className="col-md-6">
            <h5>Offline awareness ideas</h5>
            <ul>
              <li>
                Short 5–10 minute talks in lectures, team meetings or society
                gatherings.
              </li>
              <li>
                Poster competitions in colleges on the theme of blood donation.
              </li>
              <li>
                Small stalls during fests to register potential blood donors.
              </li>
              <li>
                Street plays or skits explaining the importance of donating
                regularly.
              </li>
            </ul>
          </div>
        </div>
      </AnimatedSection>

      {/* WHY AWARENESS MATTERS */}
      <AnimatedSection className="mb-5">
        <h2>Why awareness matters for this project</h2>
        <p>
          For BloodCare, awareness is not just a “bonus” section. It is a core
          part of the platform&apos;s design. Even the best matching system
          fails if there are no donors in the database.
        </p>
        <p>
          That is why real NGOs invest time in school and college programs,
          corporate sessions and media campaigns. The more people understand how
          safe and easy blood donation is, the more stable the blood supply
          becomes for hospitals.
        </p>
        <p className="small text-muted">
          A single unit of blood can save up to three lives!!
        </p>
      </AnimatedSection>
    </div>
  );
};

export default SpreadAwareness;
