import { useNavigate } from "react-router-dom";
import "../../CSS/Navbar.css";

function Navbar() {

    const navigate = useNavigate();

    const fullName = localStorage.getItem("fullName");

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

                <div>

                    <h4 className="navbar-title mb-0">
                        Dashboard
                    </h4>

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