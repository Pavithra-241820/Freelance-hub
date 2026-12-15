
import React from "react";
import {
  Routes,
  Route,
  Link,
  Navigate,
  useNavigate,
} from "react-router-dom";

import ProjectDetails from "./ProjectDetails";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";

import "./App.css";

// HOME PAGE
function Home() {
  const navigate = useNavigate();

  let user = null;

  try {
    user = JSON.parse(sessionStorage.getItem("user") || "null");
  } catch {
    user = null;
  }

  // LOGOUT
  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  // CATEGORIES
  const categories = [
    { icon: "⌘", name: "Web Development", count: "120+ Projects" },
    { icon: "✳", name: "UI/UX Design", count: "85+ Projects" },
    { icon: "▣", name: "App Development", count: "65+ Projects" },
    { icon: "✎", name: "Content Writing", count: "90+ Projects" },
    { icon: "📊", name: "Data Analytics", count: "45+ Projects" },
    { icon: "💻", name: "Frontend Development", count: "70+ Projects" },
  ];

  // SIX PROJECTS
  const projects = [
    {
      id: 1,
      icon: "◈",
      time: "5 days ago",
      category: "Web Development",
      title: "Modern E-commerce Website",
      skills: ["React", "CSS", "Node.js"],
      budget: "₹15,000",
      minPrice: "₹10,000",
    },
    {
      id: 2,
      icon: "✳",
      time: "1 day ago",
      category: "UI/UX Design",
      title: "Mobile App UI Design",
      skills: ["Figma", "UI Design", "Prototype"],
      budget: "₹8,000",
      minPrice: "₹5,000",
    },
    {
      id: 3,
      icon: "▣",
      time: "2 days ago",
      category: "Frontend Development",
      title: "Business Landing Page",
      skills: ["HTML", "CSS", "JavaScript"],
      budget: "₹6,000",
      minPrice: "₹3,000",
    },
    {
      id: 4,
      icon: "✍",
      time: "3 days ago",
      category: "Content Writing",
      title: "Website Content Writing",
      skills: ["English Writing", "SEO", "Research"],
      budget: "₹5,000",
      minPrice: "₹2,500",
    },
    {
      id: 5,
      icon: "📱",
      time: "4 days ago",
      category: "App Development",
      title: "Student Task Management App",
      skills: ["React Native", "JavaScript", "Firebase"],
      budget: "₹12,000",
      minPrice: "₹7,000",
    },
    {
      id: 6,
      icon: "📊",
      time: "6 days ago",
      category: "Data Analytics",
      title: "Sales Data Dashboard",
      skills: ["Python", "Excel", "Power BI"],
      budget: "₹9,000",
      minPrice: "₹4,500",
    },
  ];

  return (
    <div className="home-page" id="home">

      {/* NAVBAR */}
      <header className="home-navbar">
        <Link to="/" className="home-logo">
          ✦ FreelanceHub
        </Link>

        <nav className="home-nav-links">
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
        </nav>

        <div className="home-nav-actions">
          {user ? (
            <>
              <span className="nav-login">
                Hi, {user.name || "User"} 👋
              </span>

              <button
                type="button"
                className="nav-register"
                onClick={handleLogout}
              >
                Logout ↗
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-login">
                Log In
              </Link>

              <Link to="/register" className="nav-register">
                Get Started ↗
              </Link>
            </>
          )}
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">

          <p className="hero-label">
            THE FUTURE OF FREELANCING STARTS HERE ✦
          </p>

          <h1>
            Your talent.
            <br />
            Your <span>freedom.</span>
            <br />
            Your future.
          </h1>

          <p className="hero-description">
            Discover meaningful projects, connect with brilliant minds
            and turn your skills into something extraordinary.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="hero-primary-btn">
              Explore Projects ↗
            </a>

            <a href="#categories" className="hero-secondary-btn">
              Discover More →
            </a>
          </div>

          <div className="community-info">
            <div className="community-avatars">
              <span>👩🏻</span>
              <span>👨🏽</span>
              <span>👩🏽</span>
              <span>👨🏻</span>
            </div>

            <div>
              <h4>Join a growing community</h4>
              <p>Where skills meet opportunities.</p>
            </div>
          </div>
        </div>

        {/* HERO VISUAL */}
        <div className="hero-visual">
          <div className="visual-glow"></div>

          <div className="floating-label available-label">
            <span className="available-dot"></span>
            AVAILABLE FOR WORK
          </div>

          <div className="creative-card">
            <p className="creative-small">✦ FEATURED TALENT</p>

            <div className="creative-symbol">✧</div>

            <h2>
              Creative minds.
              <br />
              Building the digital world,
              <span> together.</span>
            </h2>

            <div className="creative-tags">
              <span>✦ DESIGN</span>
              <span>⌘ DEVELOPMENT</span>
              <span>✎ CREATIVE</span>
            </div>

            <div className="creative-bottom">
              <div>
                <span>↗</span>
                <h4>New opportunities</h4>
                <p>Find your next project</p>
              </div>

              <div>
                <span>✓</span>
                <h4>Work your way</h4>
                <p>Build your own journey</p>
              </div>
            </div>
          </div>

          <div className="floating-star star-one">✦</div>
          <div className="floating-star star-two">✧</div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section" id="about">
        <div className="stat-item">
          <h2>1,200+</h2>
          <p>Talented Freelancers</p>
        </div>

        <div className="stat-item">
          <h2>850+</h2>
          <p>Projects Posted</p>
        </div>

        <div className="stat-item">
          <h2>500+</h2>
          <p>Happy Clients</p>
        </div>

        <div className="stat-item">
          <h2>30+</h2>
          <p>Skill Categories</p>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories-section" id="categories">
        <div className="section-heading">
          <p>EXPLORE YOUR POTENTIAL</p>

          <h2>
            Find your creative <span>space.</span>
          </h2>

          <p className="section-description">
            Whatever your talent, there's a place for it here.
          </p>
        </div>

        <div className="category-grid">
          {categories.map((category, index) => (
            <a
              href="#projects"
              className="category-card"
              key={index}
            >
              <div className="category-icon">{category.icon}</div>
              <h3>{category.name}</h3>
              <p>{category.count}</p>
              <span className="category-arrow">↗</span>
            </a>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects-section" id="projects">
        <div className="projects-heading">
          <div>
            <p>YOUR NEXT BIG OPPORTUNITY</p>

            <h2>
              Projects worth <span>creating for.</span>
            </h2>

            <p className="section-description">
              Discover exciting work from clients looking for talent.
            </p>
          </div>

          <a href="#projects" className="view-all-link">
            View All Projects ↗
          </a>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-top">
                <span className="project-icon">
                  {project.icon}
                </span>

                <span className="project-time">
                  {project.time}
                </span>
              </div>

              <p className="project-category">
                {project.category}
              </p>

              <h3>{project.title}</h3>

              <div className="project-skills">
                {project.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

              <div className="project-divider"></div>

              <p className="budget-label">
                PROJECT BUDGET
              </p>

              <div className="project-bottom">
                <div>
                  <h2>{project.budget}</h2>
                  <small>Minimum: {project.minPrice}</small>
                </div>

                <Link
                  to={"/project/" + project.id}
                  className="project-view"
                >
                  View Project ↗
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="final-cta">
        <div className="cta-decoration">✦</div>

        <p>YOUR JOURNEY STARTS HERE</p>

        <h2>
          Don't just dream it.
          <br />
          <span>Build it.</span>
        </h2>

        <p className="cta-description">
          Your next opportunity is waiting. Join a community where
          great work begins with great connections.
        </p>

        <Link to="/register" className="cta-button">
          Get Started Today ↗
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <div>
          <Link to="/" className="footer-logo">
            ✦ FreelanceHub
          </Link>

          <p>Where talent finds its opportunity.</p>
        </div>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#projects">Projects</a>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>

        <p className="copyright">
          © 2026 FreelanceHub. Built for creative minds. 💜
        </p>
      </footer>

    </div>
  );
}

// LOGIN FIRST, HOME AFTER LOGIN
function EntryRoute() {
  const token = sessionStorage.getItem("token");
  const user = sessionStorage.getItem("user");

  if (token && user) {
    return <Home />;
  }

  return <Login />;
}

// PROTECT PRIVATE PAGES
function ProtectedRoute({ children }) {
  const token = sessionStorage.getItem("token");
  const user = sessionStorage.getItem("user");

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// APP ROUTES
function App() {
  return (
    <Routes>
      <Route path="/" element={<EntryRoute />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/project/:id"
        element={
          <ProtectedRoute>
            <ProjectDetails />
          </ProtectedRoute>
        }
      />

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}

export default App;
