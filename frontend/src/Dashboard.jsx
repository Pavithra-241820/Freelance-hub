
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [showWelcome, setShowWelcome] = useState(true);
  const [showGoodbye, setShowGoodbye] = useState(false);

  const user = JSON.parse(sessionStorage.getItem("user") || "null");

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  if (!user) return null;

  const handleLogout = () => {
    setShowGoodbye(true);

    setTimeout(() => {
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("user");
      navigate("/login");
    }, 2200);
  };

  return (
    <div className="dashboard">
      <nav className="dashboard-nav">
        <h2 className="brand">✦ FreelanceHub</h2>

        <div className="nav-menu">
          <button className="nav-tab active">Home</button>
          <button
            className="nav-tab"
            onClick={() => navigate("/projects")}
          >
            Projects
          </button>
          <button className="nav-tab">My Profile</button>
          <button className="logout-btn" onClick={handleLogout}>
            Logout ↗
          </button>
        </div>
      </nav>

      {showWelcome && (
        <div className="welcome-toast">
          🎉 Welcome to FreelanceHub, {user.name}!
          <button onClick={() => setShowWelcome(false)}>×</button>
        </div>
      )}

      {showGoodbye && (
        <div className="goodbye-screen">
          <div className="goodbye-card">
            <h1>👋 Thank You!</h1>
            <p>Thank you for visiting FreelanceHub.</p>
            <p>We hope to see you again soon! 💜</p>
          </div>
        </div>
      )}

      <main className="dashboard-content">
        <p className="welcome-label">YOUR WORKSPACE ✨</p>

        <h1>
          Welcome back, <span>{user.name}</span>!
        </h1>

        <p className="dashboard-subtitle">
          Let's make something amazing happen today.
        </p>

        <section className="dashboard-card">
          <div className="card-icon">
            {user.role === "freelancer" ? "💻" : "🚀"}
          </div>

          <h2>
            {user.role === "freelancer"
              ? "Freelancer Dashboard"
              : "Client Dashboard"}
          </h2>

          <p>
            {user.role === "freelancer"
              ? "Discover exciting projects and grow your career."
              : "Find talented people and bring your ideas to life."}
          </p>

          <button
            className="primary-btn"
            onClick={() =>
              navigate(
                user.role === "freelancer"
                  ? "/projects"
                  : "/post-project"
              )
            }
          >
            {user.role === "freelancer"
              ? "Explore Projects →"
              : "Post a Project →"}
          </button>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
