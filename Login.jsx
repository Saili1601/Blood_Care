// src/pages/Login.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const found = users.find(
      (u) => u.email === form.email && u.password === form.password
    );

    if (!found) {
      alert("Invalid email or password");
      return;
    }

    login(found);
    alert(`Welcome back, ${found.name}!`);
    navigate("/choose-role");
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "80vh" }}
    >
      <div className="col-md-4 bg-white p-4 shadow rounded">
        <h2 className="mb-3 text-center">Login</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className="form-control"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  cursor: "pointer",
                  color: "#666",
                }}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
          </div>

          <p className="text-end mb-2">
            <span
              style={{ color: "#dc3545", cursor: "pointer", fontSize: "14px" }}
              onClick={() =>
                alert(
                  "Demo: Password reset link would be sent to your email."
                )
              }
            >
              Forgot password?
            </span>
          </p>

          <button type="submit" className="btn btn-danger w-100">
            Login
          </button>
        </form>

        <p className="mt-3 text-center mb-0">
          New here?{" "}
          <Link to="/register" className="text-danger">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
