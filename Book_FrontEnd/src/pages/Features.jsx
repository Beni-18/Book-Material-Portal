import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

const Features = () => {
  const features = [
    {
      icon: "📚",
      title: "Upload Study Materials",
      description: "Share your study materials, notes, and resources with the community. Upload PDFs, documents, and other educational content.",
      color: "#2e7d32"
    },
    {
      icon: "📖",
      title: "Access Online Books",
      description: "Browse and access a vast collection of online books and educational resources uploaded by fellow students.",
      color: "#1976d2"
    },
    {
      icon: "⬇️",
      title: "Download Resources",
      description: "Download study materials, books, and resources shared by other users. Build your personal study library.",
      color: "#f57c00"
    },
    {
      icon: "🗑️",
      title: "Manage Your Uploads",
      description: "Full control over your content. Edit, update, or delete your uploaded materials whenever you need to.",
      color: "#d32f2f"
    },
    {
      icon: "🔍",
      title: "Search & Discover",
      description: "Find exactly what you need with our powerful search functionality. Filter by subject, type, or uploader.",
      color: "#7b1fa2"
    },
    {
      icon: "👥",
      title: "Community Driven",
      description: "Join a community of learners sharing knowledge. Rate, review, and recommend resources to help others.",
      color: "#388e3c"
    }
  ];

  return (
    <div className="features-page">
      <nav className="navbar navbar-expand-lg custom-navbar w-100">
        <div className="container-fluid px-4">
          <Link className="navbar-brand" to="/">Book Forum</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><Link className="nav-link" to="/features">Features</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/upload">Upload</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/login">Logout</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      <main className="page container-fluid px-0 py-4">
        <div className="features-header text-center mb-5">
          <h1 className="features-title">🌟 Book Forum Features</h1>
          <p className="features-subtitle">
            Discover all the amazing things you can do with our educational platform
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="feature-card"
              style={{ '--feature-color': feature.color }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              <div className="feature-accent"></div>
            </div>
          ))}
        </div>

        <div className="features-cta text-center mt-5">
          <h3 className="mb-3">Ready to get started?</h3>
          <div className="cta-buttons">
            <Link to="/signup" className="btn btn-green btn-lg me-3">
              <span className="btn-icon">🚀</span>
              Join Now
            </Link>
            <Link to="/upload" className="btn btn-outline-green btn-lg">
              <span className="btn-icon">📤</span>
              Start Uploading
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Features;
