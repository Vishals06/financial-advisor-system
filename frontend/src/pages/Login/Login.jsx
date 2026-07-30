import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../services/authService";

import "../../CSS/Login.css";
import logo from "../../assets/logo.png";

function Login() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await loginUser(loginData);

      localStorage.setItem("token", response.token);
      localStorage.setItem("userId", response.userId);
      localStorage.setItem("fullName", response.fullName);
      localStorage.setItem("email", response.email);

      navigate("/dashboard");
    } catch (error) {
      if (error.response) {
        setError(error.response.data.message);
      } else {
        setError("Server not reachable.");
      }
    }
  };

  return (
    <div className="login-page">
      <div className="login-shell">
        <div className="login-hero">
          <img src={logo} alt="FinTrack" className="hero-logo" />
          <h1>FinTrack</h1>
          <p>Welcome back to your smarter money space.</p>
          <p>Access your planner, reminders, goals, and investment insights in one secure dashboard.</p>

          <div className="hero-points">
            <div className="hero-point">
              <i className="bi bi-shield-check"></i>
              <span>Secure account access</span>
            </div>
            <div className="hero-point">
              <i className="bi bi-lightning-charge"></i>
              <span>Fast planning and insights</span>
            </div>
            <div className="hero-point">
              <i className="bi bi-graph-up-arrow"></i>
              <span>Clear progress tracking</span>
            </div>
          </div>
        </div>

        <div className="login-card">
          <div className="brand-block">
            <img src={logo} alt="FinTrack" className="logo" />
            <div>
              <h2 className="brand-title">FinTrack</h2>
              <p className="brand-subtitle">Sign in to continue</p>
            </div>
          </div>

          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input type="email" name="email" className="form-control" placeholder="Enter email" value={loginData.email} onChange={handleChange} required />
            </div>

            <div className="mb-4">
              <label className="form-label">Password</label>
              <input type="password" name="password" className="form-control" placeholder="Enter password" value={loginData.password} onChange={handleChange} required />
            </div>

            <button type="submit" className="btn btn-login w-100">Login</button>
          </form>

          <p className="text-center mt-4 login-link">
            Don’t have an account?
            <Link to="/register"> Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;