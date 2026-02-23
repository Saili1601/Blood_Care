// src/pages/About.jsx
import AnimatedSection from "../components/AnimatedSection.jsx";

const About = () => {
  return (
    <div className="container py-5 about-page">
      {/* TOP SECTION */}
      <AnimatedSection className="mb-5">
        <div className="row g-4 align-items-center">
          <div className="col-md-6">
            <h1>About BloodCare</h1>
            <p className="lead">
              BloodCare is a student-built blood donation platform inspired by
              real organizations like BloodConnect. Our aim is that{" "}
              <strong>
                no patient should lose their life because blood was not found on
                time.
              </strong>
            </p>
            <p>
              The platform connects three groups: donors, hospitals and
              recipients. Donors can register, keep their health information
              updated and get notifications when their blood group is needed.
              Hospitals can publish blood requirements, and recipients can
              quickly see which hospitals are asking for blood in their city.
            </p>
            <p>
              Although this project is created for academics, the flows are
              designed as close as possible to real-world systems: eligibility
              checks, tracking donations, issuing certificates and showing
              real-time hospital needs.
            </p>
          </div>

          <div className="col-md-6 text-center">
            <img
              src="/images/about-team.jpg"
              alt="Team working for blood donation"
              className="img-fluid rounded shadow"
            />
          </div>
        </div>
      </AnimatedSection>

      {/* OUR STORY */}
      <AnimatedSection className="mb-5">
        <h2>Our Story</h2>
        <p>
          BloodCare started as an idea after seeing friends and family struggle
          to find blood units in emergencies. Most of the time, people post on
          WhatsApp, calls and social media at the last minute, hoping someone
          with the right blood group will see the message.
        </p>
        <p>We wanted a structured platform where:</p>
        <ul>
          <li>donors can register in advance,</li>
          <li>hospitals can publish verified requirements,</li>
          <li>recipients can see all options in one place.</li>
        </ul>
        <p>
          This project is built using React for the front-end and can later be
          connected to a backend (PHP / Node / Firebase) for real deployments.
          The same interface can be reused by NGOs or hospitals with minimal
          changes.
        </p>
      </AnimatedSection>

      {/* WHAT MAKES IT DIFFERENT */}
      <AnimatedSection className="mb-5">
        <h2 className="mb-4">What makes BloodCare different?</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <h4>Eligibility check</h4>
            <p>
              Before every donation, donors fill a short health form. The system
              checks weight, haemoglobin and other factors to show if they are
              likely to be eligible, and advises them to consult a doctor if
              anything is doubtful.
            </p>
          </div>
          <div className="col-md-4">
            <h4>Digital certificates</h4>
            <p>
              After a successful donation, donors instantly receive a
              certificate with their name, blood group, amount donated and date
              – which can be printed or saved as PDF. This adds motivation and a
              professional touch for the project.
            </p>
          </div>
          <div className="col-md-4">
            <h4>Hospital-focused design</h4>
            <p>
              Instead of just showing donors, BloodCare shows hospital-wise
              requirements. Donors know exactly which hospital needs blood, how
              many units and how urgent the request is.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* WHO IS IT FOR */}
      <AnimatedSection className="mb-5">
        <h2 className="mb-3">Who is BloodCare for?</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <h5>Voluntary donors</h5>
            <p>
              People who are healthy and want to donate blood regularly can
              create an account, update their blood group, and get notified
              whenever their blood is needed in nearby hospitals.
            </p>
          </div>
          <div className="col-md-4">
            <h5>Hospitals & blood banks</h5>
            <p>
              Hospitals can post requirements mentioning blood group, units,
              city and urgency. In a future version, they can also track how
              many requests were fulfilled through the platform.
            </p>
          </div>
          <div className="col-md-4">
            <h5>Patients & relatives</h5>
            <p>
              Family members searching for blood can see a list of hospitals in
              their area which have requested blood for that group, instead of
              calling places randomly without any information.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* TECHNOLOGY SECTION */}
      <AnimatedSection className="mb-5">
        <h2 className="mb-3">Technology behind BloodCare</h2>
        <p>
          BloodCare is built primarily using <strong>React</strong> with{" "}
          <strong>Vite</strong> for fast development. Routing is handled by{" "}
          <strong>react-router-dom</strong>, and application state for login is
          managed via a simple <strong>AuthContext</strong>.
        </p>
        <ul>
          <li>
            <strong>Front-end:</strong> React, React Router, Bootstrap styling.
          </li>
          <li>
            <strong>State management:</strong> React Context for authentication
            and user data.
          </li>
          <li>
            <strong>Storage (demo):</strong> Browser <code>localStorage</code>{" "}
            for users, donations, camp requests and hospital notifications.
          </li>
          <li>
            <strong>Future scope:</strong> Replace localStorage with a real
            database + backend APIs, add admin dashboards and SMS / email
            notifications.
          </li>
        </ul>
      </AnimatedSection>

      {/* FAQ SECTION */}
      <AnimatedSection className="mb-5">
        <h2>Frequently Asked Questions</h2>
        <h6>Is BloodCare a real NGO?</h6>
        <p>
          Currently, BloodCare is an academic project built to demonstrate how a
          real NGO platform could work. With the right backend and partnerships,
          it can be extended and used by actual organizations.
        </p>
        <h6>Where does the data go?</h6>
        <p>
          For demo purposes, donor and camp data is stored in the browser using{" "}
          <code>localStorage</code>. In a real system, this would be stored in a
          secure database with proper privacy controls and user consent.
        </p>
        <h6>Can hospitals actually use it?</h6>
        <p>
          The current version is a prototype. It shows the complete flow – from
          publishing requirements to matching donors and issuing certificates –
          which can later be linked to real hospital APIs or admin dashboards.
        </p>
      </AnimatedSection>
    </div>
  );
};

export default About;
