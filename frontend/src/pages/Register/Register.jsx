import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../../services/registerService";

import "../../CSS/Register.css";
import logo from "../../assets/logo.png";

function Register() {
  const navigate = useNavigate();

  const [userData, setUserData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await registerUser(userData);
      alert("Registration Successful");
      navigate("/");
    } catch (error) {
      if (error.response) {
        setError(error.response.data.message);
      } else {
        setError("Registration Failed");
      }
    }
  };

  return (
    <div className="register-page">
      <div className="register-shell">
        <div className="register-visual-panel">
          <div className="visual-glow"></div>
          <div className="visual-card">
            <div className="visual-logo-wrap">
              <img src={logo} alt="FinTrack logo" className="visual-logo" />
            </div>
            <h1>Plan smarter. Grow faster.</h1>
            <p>Bring your income, expenses, goals, reminders, and investment strategy into one intelligent financial workspace.</p>

            <div className="visual-highlights">
              <div className="highlight-pill">Goal tracking</div>
              <div className="highlight-pill">Expense clarity</div>
              <div className="highlight-pill">Reminder control</div>
              <div className="highlight-pill">Investment planning</div>
            </div>

            <div className="visual-metrics">
              <div className="metric-block">
                <strong>₹ 2.4L</strong>
                <span>Monthly outlook</span>
              </div>
              <div className="metric-block">
                <strong>5 key tools</strong>
                <span>Planner & insights</span>
              </div>
            </div>

            <div className="visual-feature-list">
              <div className="feature-row">
                <i className="bi bi-check-circle-fill"></i>
                <span>Track bills, EMIs, and subscriptions</span>
              </div>
              <div className="feature-row">
                <i className="bi bi-check-circle-fill"></i>
                <span>Monitor savings goals and progress</span>
              </div>
              <div className="feature-row">
                <i className="bi bi-check-circle-fill"></i>
                <span>Receive investment recommendations</span>
              </div>
            </div>
          </div>
        </div>

        <div className="register-card">
          <div className="brand-block">
            <img src={logo} alt="Logo" className="logo" />
            <div>
              <h2 className="brand-title">FinTrack</h2>
              <p className="brand-subtitle">Create your financial workspace</p>
            </div>
          </div>

          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input type="text" name="fullName" className="form-control" value={userData.fullName} onChange={handleChange} required />
            </div>

            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input type="email" name="email" className="form-control" value={userData.email} onChange={handleChange} required />
            </div>

            <div className="mb-4">
              <label className="form-label">Password</label>
              <input type="password" name="password" className="form-control" value={userData.password} onChange={handleChange} required />
            </div>

            <button type="submit" className="btn btn-register w-100">Create account</button>
          </form>

          <p className="text-center mt-4 register-link">
            Already have an account?
            <Link to="/"> Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;