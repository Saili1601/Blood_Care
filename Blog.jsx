// src/pages/Blog.jsx
import { useState } from "react";
import AnimatedSection from "../components/AnimatedSection.jsx";

const posts = [
  {
    id: 1,
    title: "First-time donor guide: what to expect",
    date: "12 Nov 2025",
    summary:
      "Nervous about donating blood for the first time? Here is a simple step-by-step guide that explains the process, eligibility and safety checks.",
    content: `
      Donating blood for the first time can feel scary, but the process is
      actually very simple and well controlled.

      1. Registration – The blood bank collects your basic details.
      2. Health check – Weight, temperature, blood pressure and haemoglobin are checked.
      3. Questionnaire – You answer questions about recent illnesses, medicines, travel, etc.
      4. Donation – Actual donation usually takes 8–10 minutes.
      5. Rest & refreshments – You rest for 10–15 minutes and have juice / snacks.

      You can usually go back to normal activities the same day. Drink plenty of water
      and avoid very heavy exercise right after donating.
    `,
  },
  {
    id: 2,
    title: "How one donation can save up to three lives",
    date: "25 Oct 2025",
    summary:
      "Your donated blood is separated into red cells, plasma and platelets. Each component can help a different patient.",
    content: `
      Whole blood is rarely given directly to patients. In most modern blood banks,
      your donated blood is separated into components:

      • Red blood cells – used for patients with severe anaemia, surgery, trauma.
      • Plasma – used for burns, liver disease and certain clotting problems.
      • Platelets – used for cancer patients, dengue cases and bone marrow disorders.

      This is why a single donation is said to help up to three different patients.
    `,
  },
  {
    id: 3,
    title: "Top myths about blood donation – busted",
    date: "01 Oct 2025",
    summary:
      "From 'I will feel weak forever' to 'donation is unsafe', we bust the most common myths around blood donation.",
    content: `
      Myth: Donating blood will make me permanently weak.
      Fact: The body replaces the donated volume within 24–48 hours and red cells within a few weeks.

      Myth: It is unsafe and I may get infections.
      Fact: Needles and bags are single-use and sterile. They are discarded after each donation.

      Myth: I cannot donate if I wear glasses.
      Fact: Eye power or glasses do not stop you from donating blood.
    `,
  },
  {
    id: 4,
    title: "Who should NOT donate blood?",
    date: "18 Sep 2025",
    summary:
      "Some medical conditions and situations make blood donation unsafe for the donor or recipient.",
    content: `
      People with very low weight, low haemoglobin, uncontrolled blood pressure,
      certain heart or lung diseases, or recent major surgeries are usually
      advised not to donate.

      Recent tattoos, piercings, infections, pregnancy and some medicines may
      also require a temporary deferral. Always answer the medical questionnaire
      honestly – it protects both you and the patient.
    `,
  },
  {
    id: 5,
    title: "How to organize a blood donation camp in your college",
    date: "05 Sep 2025",
    summary:
      "Planning a campus blood donation drive? Here is a simple checklist to get started.",
    content: `
      • Get permission from your college management.
      • Contact a licensed blood bank / hospital.
      • Fix a date, venue and expected number of donors.
      • Promote the camp through posters, WhatsApp groups and class announcements.
      • Arrange volunteers for registration, crowd management and refreshments.
    `,
  },
];

const Blog = () => {
  const [selectedPost, setSelectedPost] = useState(posts[0]);

  return (
    <div className="container py-5">
      <AnimatedSection className="mb-4">
        <h1 className="mb-3">BloodCare Blog</h1>
        <p className="lead">
          Stories, facts and guides to make blood donation safer and easier for
          donors, patients and hospitals.
        </p>
      </AnimatedSection>

      {/* Cards list */}
      <AnimatedSection className="mb-5">
        <div className="row g-4 mt-2">
          {posts.map((post) => (
            <div className="col-md-4" key={post.id}>
              <div className="card h-100 shadow-sm blog-card">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{post.title}</h5>
                  <p className="card-subtitle mb-2 text-muted small">
                    {post.date}
                  </p>
                  <p className="card-text flex-grow-1">{post.summary}</p>
                  <button
                    type="button"
                    className="btn btn-link p-0 mt-2"
                    onClick={() => setSelectedPost(post)}
                  >
                    Read full article
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* Full article viewer */}
      <AnimatedSection>
        <div className="row">
          <div className="col-md-8">
            <div className="card shadow-sm">
              <div className="card-body">
                <h3 className="card-title">{selectedPost.title}</h3>
                <p className="text-muted small mb-3">{selectedPost.date}</p>
                {selectedPost.content.split("\n").map((para, i) =>
                  para.trim() ? (
                    <p key={i} className="card-text">
                      {para.trim()}
                    </p>
                  ) : null
                )}
              </div>
            </div>
          </div>
          <div className="col-md-4 mt-4 mt-md-0">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Why this blog exists</h5>
                <p className="card-text">
                  The BloodCare blog is focused on first-time donors and people
                  who are searching for blood in emergencies. All content is
                  educational and meant for awareness only.
                </p>
                <p className="card-text small text-muted">
                  Always follow instructions given by qualified doctors and
                  blood bank staff. This project is a demo and does not replace
                  medical advice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default Blog;
