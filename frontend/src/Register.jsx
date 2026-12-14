
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Register.css";

function Register() {
  const [accountType, setAccountType] = useState("Freelancer");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (password !== confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "https://freelance-hub-czig.onrender.com/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password,
            role: accountType.toLowerCase(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      setMessage("Account created successfully!");

      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setAccountType("Freelancer");

    } catch (error) {
      console.error("Registration Error:", error);
      setMessage(error.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">

        <Link to="/" className="register-brand">
          ✦ FreelanceHub
        </Link>

        <p className="register-tag">JOIN OUR COMMUNITY</p>

        <h1>Create your <span>account.</span></h1>

        <p className="register-subtitle">
          Start your journey and discover new opportunities.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />

          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            minLength={6}
            required
          />

          <label>Choose Account Type</label>

          <div className="account-options">
            <button
              type="button"
              className={
                accountType === "Freelancer"
                  ? "account-option selected"
                  : "account-option"
              }
              onClick={() => setAccountType("Freelancer")}
            >
              <span>✦</span>
              Freelancer
              <small>Find projects</small>
            </button>

            <button
              type="button"
              className={
                accountType === "Client"
                  ? "account-option selected"
                  : "account-option"
              }
              onClick={() => setAccountType("Client")}
            >
              <span>◈</span>
              Client
              <small>Hire talent</small>
            </button>
          </div>

          {message && (
            <p role="status" aria-live="polite">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="register-submit"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account →"}
          </button>
        </form>

        <p className="register-login">
          Already have an account?
          <Link to="/login"> Log in</Link>
        </p>

        <Link to="/" className="register-back">
          ← Back to home
        </Link>

      </div>
    </div>
  );
}

export default Register;
