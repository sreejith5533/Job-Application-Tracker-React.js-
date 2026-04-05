import { UserContext } from "../context/UserContext";
import { useContext, useState } from "react";
import { useNavigate , Link } from "react-router-dom";
import usePasswordToggle from "../hooks/usePasswordToggle";

function LoginForm() {
  const { usear, setUser } = useContext(UserContext);
  const showPass = usePasswordToggle();
  const { type, icon, toggle } = showPass;


  const [formData, setFromData] = useState({});


  const navigate = useNavigate();

  const handleChange = (e) => {
    const { id, value } = e.target;

    setFromData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert("Please fill all the fields");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const userfound = users.find(
      (u) =>
        u.email === formData.email && u.password === formData.password,
    );

    if (userfound) {
      setUser(userfound);
      alert("Login Successful");

      setTimeout(() => {
        navigate("/")
      }, 1000);
    } else {
      alert("Invalid email or password");
    }

    console.log(formData);
  };

  return (
    <div className="container form-container">
      <form onSubmit={handleSubmit} className="login-form-div">
        <div className="login-heading text-center">
          <h3 className="text-white">Welcome Back</h3>
          <small className="small-text">
            Login to manage your job application
          </small>
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <div className="input-group-div">
            <input
              value={formData.email}
              onChange={handleChange}
              type="email"
              className="form-control"
              id="email"
            />
            <i className="fa-solid fa-envelope ab-icon"></i>
          </div>
        </div>
        <div className="mb-3">
          <div className="label-div d-flex justify-content-between align-items-center">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <a href="/passwordReset" className="forgot-password">
              Forgot Password?
            </a>
          </div>
          <div className="input-group-div">
            <input
              id="password"
              value={formData.password}
              onChange={handleChange}
              type={type}
              className="form-control"
              placeholder="Enter Your Password"
            />
            <i className="fa-solid fa-lock ab-icon"></i>
            <i className={`fa-solid ${icon} eye-icon`} id="showpass-btn" onClick={toggle}></i>
          </div>
        </div>
        <div className="d-flex align-items-center remember-div mb-3">
          <input
            type="checkbox"
            name="remember"
            className="remember-checkbox"
            id="remember"
          />
          <p className="m-0">Remember Me</p>
        </div>
        <div className="mb-3">
          <button
            type="submit"
            className="btn btn-primary w-100"
            id="login-btn"
          >
            Login
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>
        <div>
          <p className="text-center dont-acc">
            Don't have an account?
            <Link to="/Registration" className="link-text register-text">
              Register
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}

export default LoginForm;
