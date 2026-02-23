import { Routes, Route } from "react-router-dom";
import DonationPage from "./pages/DonationPage.jsx";
import AdminDonations from "./pages/AdminDonations.jsx";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import OrganizeCamp from "./pages/OrganizeCamp.jsx";
import SpreadAwareness from "./pages/SpreadAwareness.jsx";
import JoinUs from "./pages/JoinUs.jsx";
import Blog from "./pages/Blog.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import DonorDashboard from "./pages/DonorDashboard.jsx";
import RecipientDashboard from "./pages/RecipientDashboard.jsx";
import HealthForm from "./pages/HealthForm.jsx";
import Notifications from "./pages/Notifications.jsx";
import Certificate from "./pages/Certificate.jsx";
import Support from "./pages/Support.jsx";
import Contact from "./pages/Contact.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

// NEW
import Privacy from "./pages/Privacy.jsx";
import Terms from "./pages/Terms.jsx";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          {/* Public pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/organize-camp" element={<OrganizeCamp />} />
          <Route path="/spread-awareness" element={<SpreadAwareness />} />
          <Route path="/join-us" element={<JoinUs />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/support" element={<Support />} />
          <Route path="/contact" element={<Contact />} />
          {/* NEW public pages */}
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />

          {/* Auth pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected pages – only when logged in */}
          <Route
            path="/donor"
            element={
              <ProtectedRoute>
                <DonorDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/recipient"
            element={
              <ProtectedRoute>
                <RecipientDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/health-form"
            element={
              <ProtectedRoute>
                <HealthForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <Notifications />
              </ProtectedRoute>
            }
          />
          <Route
            path="/certificate"
            element={
              <ProtectedRoute>
                <Certificate />
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Home />} />
          <Route path="/donate" element={<DonationPage />} />
          <Route path="/admin/donations" element={<AdminDonations />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
