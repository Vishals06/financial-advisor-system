import { Link, useLocation, useNavigate } from "react-router-dom";
import "../../CSS/Navbar.css";

function Navbar() {

    const navigate = useNavigate();
    const location = useLocation();

    const fullName = localStorage.getItem("fullName");

    const pageTitles = {
        "/dashboard": { title: "Dashboard", subtitle: "Overview of your financial health" },
        "/planner": { title: "Financial Planner", subtitle: "Upcoming payments and planning view" },
        "/income": { title: "Income", subtitle: "Track monthly and recurring income" },
        "/expense": { title: "Expense", subtitle: "Review spending and categories" },
        "/goals": { title: "Goals", subtitle: "Monitor progress toward your targets" },
        "/investment": { title: "Investment", subtitle: "Recommendations and portfolio focus" },
        "/reports": { title: "Reports", subtitle: "Insights and analysis" },
        "/reminders": { title: "Reminders", subtitle: "Bills, EMIs, and follow-ups" },
        "/notifications": { title: "Notifications", subtitle: "Recent updates and alerts" },
    };

    const activePage = pageTitles[location.pathname] || { title: "FinTrack", subtitle: "Smart financial dashboard" };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        localStorage.removeItem("fullName");
        localStorage.removeItem("email");

        navigate("/");
    };

    return (

        <nav className="navbar navbar-expand navbar-custom">

            <div className="container-fluid">

                <div className="navbar-page-heading">

                    <h4 className="navbar-title mb-0">
                        {activePage.title}
                    </h4>
                    <span className="navbar-subtitle">
                        {activePage.subtitle}
                    </span>

                </div>

                <div className="ms-auto d-flex align-items-center">

                    <div className="user-box me-3">

                        <div className="user-avatar">

                            <i className="bi bi-person-fill"></i>

                        </div>

                        <div className="user-info">

                            <span className="user-name">
                                {fullName}
                            </span>

                            <span className="user-role">
                                Financial User
                            </span>

                        </div>

                    </div>

                    <button
                        className="btn btn-outline-primary logout-btn"
                        onClick={logout}
                    >
                        <i className="bi bi-box-arrow-right me-2"></i>
                        Logout
                    </button>

                </div>

            </div>

        </nav>

    );

}

export default Navbar;