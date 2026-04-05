import "../assets/styles/registration.css";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import usePasswordToggle from "../hooks/usePasswordToggle";

function RegistrationForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const showPass = usePasswordToggle();
  const { type, icon, toggle } = showPass;


  const showConfirmPass = usePasswordToggle();
  const { type: confirmType, icon: confirmIcon, toggle: confirmToggle } =
    showConfirmPass;

  const handleChange = (e) => {
    const { id, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.find((u) => u.email === formData.email)) {
      alert("Email already exists");

      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      return;
    }

    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      alert("Please fill all the fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    users.push(formData);

    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration successful");

    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

    navigate("/login");
  };

  return (
    <div className="container d-flex align-items-center justify-content-center mt-3">
      <div className="login-form-div">
        <form onSubmit={handleSubmit}>
          <div className="row mb-3">
            <h2 className="text-start registration-text text-white">
              Create your account
            </h2>
            <p className="mb-0 subtitle">
              Start tracking your job applications easily today.
            </p>
          </div>
          <div className="row">
            <div className="col-12 mb-3">
              <label htmlFor="name" className="form-label">
                Full Name
              </label>
              <div className="input-group-div">
                <i className="fa-solid fa-user input-icon"></i>
                <input
                  value={formData.name}
                  onChange={handleChange}
                  type="text"
                  id="name"
                  className="form-control"
                />
              </div>
            </div>
            <div className="col-12 mb-3">
              <label htmlFor="email" className="form-label">
                Email Address
              </label>
              <div className="input-group-div">
                <i className="fa-solid fa-envelope input-icon"></i>
                <input
                  value={formData.email}
                  onChange={handleChange}
                  type="text"
                  id="email"
                  className="form-control"
                />
              </div>
            </div>
            <div className="col-12 mb-3 password-div">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <div className="input-group-div">
                <i className="fa-solid fa-lock input-icon"></i>
                <input
                  value={formData.password}
                  onChange={handleChange}
                  type={type}
                  id="password"
                  className="form-control"
                />
                <span className="input-group-text" onClick={toggle}>
                  <i className={`fa-solid ${icon} eye-icon`}></i>
                </span>
              </div>
            </div>
            <div className="col-12 mb-3">
              <label htmlFor="c-password" className="form-label">
                confirm Password
              </label>
              <div className="input-group-div">
                <i className="fa-solid fa-lock input-icon"></i>
                <input
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  type={confirmType}
                  id="confirmPassword"
                  className="form-control"
                />
                <span className="input-group-text" onClick={confirmToggle}>
                  <i className={`fa-solid ${confirmIcon} eye-icon`}></i>
                </span>
              </div>
            </div>
            <div className="col-12 d-flex align-items-center">
              <input type="checkbox" name="policy" id="terms-checkbox" />
              <p className="terms-text">
                By creating an account, you agree to our
                <span className="link-text"> Terms of Service</span> and
                <span className="link-text">Privacy Policy.</span>
              </p>
            </div>
            <div className="col-12 mt-3">
              <button
                type="submit"
                id="create-btn"
                className="btn btn-primary w-100"
              >
                Create Account
                <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RegistrationForm;
