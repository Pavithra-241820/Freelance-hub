
import React from "react";
import { Link, useParams } from "react-router-dom";
import "./ProjectDetails.css";

const projectList = [
  {
    id: "1",
    icon: "◈",
    category: "Web Development",
    title: "Modern E-commerce Website",
    budget: "₹15,000",
    minPrice: "₹10,000",
    time: "5 days ago",
    duration: "2–3 weeks",
    experience: "Intermediate",
    workType: "Remote",
    skills: ["React", "CSS", "Node.js", "MongoDB"],
    description:
      "Develop a modern online shopping website with product browsing, user accounts and a smooth shopping experience.",
    requirements: [
      "Build responsive website pages",
      "Create product listing and detail pages",
      "Add shopping cart functionality",
      "Connect frontend with backend APIs",
      "Create login and registration",
      "Test on mobile and desktop",
    ],
  },
  {
    id: "2",
    icon: "✳",
    category: "UI/UX Design",
    title: "Mobile App UI Design",
    budget: "₹8,000",
    minPrice: "₹5,000",
    time: "1 day ago",
    duration: "1–2 weeks",
    experience: "Beginner",
    workType: "Remote",
    skills: ["Figma", "UI Design", "Prototype", "Wireframing"],
    description:
      "Design a clean and attractive mobile application interface with easy navigation and a smooth user experience.",
    requirements: [
      "Design at least 8 mobile screens",
      "Create wireframes and prototypes",
      "Choose suitable colours and typography",
      "Create a consistent design system",
      "Prepare a clickable Figma prototype",
      "Make revisions based on feedback",
    ],
  },
  {
    id: "3",
    icon: "▣",
    category: "Frontend Development",
    title: "Business Landing Page",
    budget: "₹6,000",
    minPrice: "₹3,000",
    time: "2 days ago",
    duration: "5–7 days",
    experience: "Beginner",
    workType: "Remote",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    description:
      "Create a professional business landing page with responsive sections and attractive animations.",
    requirements: [
      "Build a responsive homepage",
      "Add About and Services sections",
      "Create a contact form",
      "Add attractive animations",
      "Optimize for mobile devices",
      "Test all buttons and links",
    ],
  },
  {
    id: "4",
    icon: "✍",
    category: "Content Writing",
    title: "Website Content Writing",
    budget: "₹5,000",
    minPrice: "₹2,500",
    time: "3 days ago",
    duration: "4–6 days",
    experience: "Beginner",
    workType: "Remote",
    skills: ["English Writing", "SEO", "Research", "Editing"],
    description:
      "Write clear, engaging and professional website content for a small business website.",
    requirements: [
      "Write homepage content",
      "Prepare About Us content",
      "Write service descriptions",
      "Use basic SEO keywords",
      "Proofread all content",
      "Submit the final document",
    ],
  },
  {
    id: "5",
    icon: "📱",
    category: "App Development",
    title: "Student Task Management App",
    budget: "₹12,000",
    minPrice: "₹7,000",
    time: "4 days ago",
    duration: "2–3 weeks",
    experience: "Intermediate",
    workType: "Remote",
    skills: ["React Native", "JavaScript", "Firebase", "UI Design"],
    description:
      "Develop a student-friendly application to organize daily tasks, assignments and study schedules.",
    requirements: [
      "Create user registration and login",
      "Add and edit daily tasks",
      "Create assignment reminders",
      "Show task completion status",
      "Build a simple dashboard",
      "Test the application",
    ],
  },
  {
    id: "6",
    icon: "📊",
    category: "Data Analytics",
    title: "Sales Data Dashboard",
    budget: "₹9,000",
    minPrice: "₹4,500",
    time: "6 days ago",
    duration: "1–2 weeks",
    experience: "Intermediate",
    workType: "Remote",
    skills: ["Python", "Excel", "Power BI", "Data Visualization"],
    description:
      "Create an interactive dashboard to help a business understand sales performance and business trends.",
    requirements: [
      "Organize the sales dataset",
      "Clean missing or duplicate values",
      "Create sales charts and graphs",
      "Display monthly sales reports",
      "Add category-wise analysis",
      "Prepare a final dashboard",
    ],
  },
];

function ProjectDetails() {
  const { id } = useParams();

  const project = projectList.find(
    (item) => item.id === id
  );

  if (!project) {
    return (
      <div className="project-not-found">
        <h1>Project Not Found 😕</h1>
        <p>Sorry, this project does not exist.</p>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="project-details-page">

      {/* Navigation */}
      <nav className="details-navbar">
        <Link to="/" className="details-logo">
          ✦ FreelanceHub
        </Link>

        <Link to="/" className="details-back">
          ← Back to Home
        </Link>
      </nav>

      {/* Project Details */}
      <main className="details-container">

        <div className="details-card">

          <div className="details-top">
            <span className="details-icon">
              {project.icon}
            </span>

            <span className="details-time">
              {project.time}
            </span>
          </div>

          <p className="details-category">
            {project.category}
          </p>

          <h1>{project.title}</h1>

          <p className="details-description">
            {project.description}
          </p>

          <div className="details-divider" />

          {/* Project Information */}
          <h2>Project Information</h2>

          <div className="details-info-grid">

            <div className="info-box">
              <span>⏳ Duration</span>
              <strong>{project.duration}</strong>
            </div>

            <div className="info-box">
              <span>📊 Experience</span>
              <strong>{project.experience}</strong>
            </div>

            <div className="info-box">
              <span>🌍 Work Type</span>
              <strong>{project.workType}</strong>
            </div>

            <div className="info-box">
              <span>💰 Minimum Price</span>
              <strong>{project.minPrice}</strong>
            </div>

          </div>

          <div className="details-divider" />

          {/* Required Skills */}
          <h2>Required Skills</h2>

          <div className="details-skills">
            {project.skills.map((skill) => (
              <span key={skill}>
                {skill}
              </span>
            ))}
          </div>

          {/* Requirements */}
          <h2>Project Requirements</h2>

          <ul className="requirements-list">
            {project.requirements.map((requirement, index) => (
              <li key={index}>
                ✓ {requirement}
              </li>
            ))}
          </ul>

          {/* Budget */}
          <div className="details-budget">

            <div>
              <p>ESTIMATED PROJECT BUDGET</p>

              <h2>{project.budget}</h2>

              <small>
                Minimum price: {project.minPrice}
              </small>
            </div>

            <Link
              to="/login"
              className="apply-project-btn"
            >
              Log in to Apply ↗
            </Link>

          </div>

        </div>

      </main>
    </div>
  );
}

// IMPORTANT: Default export for App.jsx
export default ProjectDetails;
