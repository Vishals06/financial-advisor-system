import { NavLink } from "react-router-dom";

import "../../CSS/Sidebar.css";
import logo from "../../assets/logo.png";

function Sidebar() {

    return (

        <aside className="sidebar">

            <div className="sidebar-header">

                <img
                    src={logo}
                    alt="FinTrack"
                    className="sidebar-logo"
                />

                <h4 className="sidebar-title">
                    FinTrack
                </h4>

                <p className="sidebar-subtitle">
                    Smart Financial Advisor
                </p>

            </div>

            <ul className="nav flex-column">

                <li className="nav-item">
                    <NavLink to="/dashboard" className="nav-link">
                        <i className="bi bi-house-door-fill"></i>
                        Dashboard
                    </NavLink>
                </li>

                <li className="nav-item">
                    <NavLink to="/planner" className="nav-link">
                        <i className="bi bi-calendar-check-fill"></i>
                        Financial Planner
                    </NavLink>
                </li>

                <li className="nav-item">
                    <NavLink to="/income" className="nav-link">
                        <i className="bi bi-cash-stack"></i>
                        Income
                    </NavLink>
                </li>

                <li className="nav-item">
                    <NavLink to="/expense" className="nav-link">
                        <i className="bi bi-credit-card-fill"></i>
                        Expense
                    </NavLink>
                </li>

                <li className="nav-item">
                    <NavLink to="/goals" className="nav-link">
                        <i className="bi bi-bullseye"></i>
                        Goals
                    </NavLink>
                </li>

                <li className="nav-item">
                    <NavLink to="/investment" className="nav-link">
                        <i className="bi bi-graph-up-arrow"></i>
                        Investment
                    </NavLink>
                </li>

                <li className="nav-item">
                    <NavLink to="/reports" className="nav-link">
                        <i className="bi bi-bar-chart-fill"></i>
                        Reports
                    </NavLink>
                </li>

                <li className="nav-item">
                    <NavLink to="/reminders" className="nav-link">
                        <i className="bi bi-bell-fill"></i>
                        Reminder
                    </NavLink>
                </li>

                <li className="nav-item">
                    <NavLink to="/notifications" className="nav-link">
                        <i className="bi bi-envelope-fill"></i>
                        Notification
                    </NavLink>
                </li>

            </ul>

        </aside>

    );

}

export default Sidebar;