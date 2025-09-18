import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../lib/axios";

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.username || !formData.email || !formData.password) return;
    try {
      setSubmitting(true);
      await api.post("/api/users/register", formData);
      navigate("/login");
    } catch (err) {
      alert(err?.response?.data || "Signup failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="signup-box">
      <div className="text-center mb-4">
        <div className="signup-icon">📝</div>
        <h2>Sign Up</h2>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">
            <span className="input-icon">👤</span>
            Username
          </label>
          <div className="input-group">
            <input
              type="text"
              name="username"
              className="form-control input-with-icon"
              value={formData.username}
              onChange={handleChange}
              placeholder="Choose a username"
              required
            />
          </div>
        </div>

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
              placeholder="Create a password"
              required
            />
          </div>
        </div>

        <button type="submit" className="btn btn-green w-100 signup-btn" disabled={submitting}>
          <span className="btn-icon">🎉</span>
          {submitting ? "Signing up..." : "Sign Up"}
        </button>
      </form>

      <p className="text-center mt-3">
        Already have an account?{" "}
        <span
          className="text-green link-with-icon"
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/login")}
        >
          Login <span>✨</span>
        </span>
      </p>
    </div>
  );
};

export default Signup;