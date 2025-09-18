import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";
import api from "../lib/axios";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      const { data } = await api.post("/api/users/login", formData);
      localStorage.setItem("currentUser", JSON.stringify(data));
      navigate("/");
    } catch (err) {
      alert(err?.response?.data || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="text-center mb-4">
          <div className="login-icon">🔐</div>
          <h2>Login</h2>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">
              <span className="input-icon">📧</span>
              Email
            </label>
            <div className="input-group">
              <input
                type="email"
                name="email"
                className="form-control input-with-icon"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">
              <span className="input-icon">🔒</span>
              Password
            </label>
            <div className="input-group">
              <input
                type="password"
                name="password"
                className="form-control input-with-icon"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-green w-100 login-btn" disabled={submitting}>
            <span className="btn-icon">🚀</span>
            {submitting ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center mt-3">
          Don't have an account? <Link to="/signup" className="link-with-icon">Sign up <span>✨</span></Link>
        </p>
      </div>
    </div>
  );
};

export default Login;