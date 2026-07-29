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
        password: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setUserData({
            ...userData,
            [e.target.name]: e.target.value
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

<div className="register-card">

<div className="text-center">

<img
src={logo}
alt="Logo"
className="logo"
/>

<h2 className="brand-title">
FinTrack
</h2>

<p className="brand-subtitle">
Track Finance. Build Future.
</p>

</div>

{error && (
<div className="alert alert-danger">
{error}
</div>
)}

<form onSubmit={handleSubmit}>

<div className="mb-3">

<label className="form-label">
Full Name
</label>

<input
type="text"
name="fullName"
className="form-control"
value={userData.fullName}
onChange={handleChange}
required
/>

</div>

<div className="mb-3">

<label className="form-label">
Email Address
</label>

<input
type="email"
name="email"
className="form-control"
value={userData.email}
onChange={handleChange}
required
/>

</div>

<div className="mb-4">

<label className="form-label">
Password
</label>

<input
type="password"
name="password"
className="form-control"
value={userData.password}
onChange={handleChange}
required
/>

</div>

<button
type="submit"
className="btn btn-register w-100"
>
Create Account
</button>

</form>

<p className="text-center mt-4 register-link">

Already have an account?

<Link to="/">
 Login
</Link>

</p>

</div>

</div>
);

}

export default Register;