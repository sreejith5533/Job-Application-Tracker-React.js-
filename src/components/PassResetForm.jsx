import { useNavigate } from "react-router-dom";
import { useState } from "react";
import usePasswordToggle from "../hooks/usePasswordToggle";

function PassResetForm({ user, setUser }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});

  const oldPass = usePasswordToggle();
  const newPass = usePasswordToggle();
  const confirmPass = usePasswordToggle();

  console.log(formData);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => {
      return {
        ...prev,
        [id]: value,
      };
    });
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (!formData.oldpass || !formData.newpass || !formData.confirmpass) {
      alert("Please fill all the fields");
      return;
    }

    if (formData.newpass !== formData.confirmpass) {
      alert("Passwords do not match");
      return;
    }

    if (formData.oldpass === user.password) {
      if (formData.newpass === formData.confirmpass) {
        setUser((prev) => ({
          ...prev,
          password: formData.newpass,
        }));

        users.forEach((u) => {
          if (u.email === user.email) {
            u.password = formData.newpass;
          }
        });

        localStorage.setItem("users", JSON.stringify(users));
      }
    }

    setFormData({
      oldpass: "",
      newpass: "",
      confirmpass: "",
    });

    setTimeout(() => {
      navigate("/login");
    }, 1000);
  };

  return (
    <form onSubmit={handlePasswordChange} className="form-div">
      <h4 className="text-center text-white heading-text">Reset Password</h4>
      <div className="mb-3">
        <label htmlFor="oldpass" className="form-label">
          Old Password :
        </label>
        <div className="input-group">
          <input
            value={formData.oldpass}
            onChange={handleChange}
            id="oldpass"
            type={oldPass.type}
            placeholder="Enter Old Password"
            className="form-control"
          />
          <span className="input-group-text" onClick={oldPass.toggle}>
            <i className={`fa-solid ${oldPass.icon} eye-icon`}></i>
          </span>
        </div>
      </div>
      <div className="mb-3">
        <label htmlFor="newpass" className="form-label">
          New Password :
        </label>
        <div className="input-group">
          <input
            value={formData.newpass}
            onChange={handleChange}
            id="newpass"
            type={newPass.type}
            placeholder="Enter Old Password"
            className="form-control"
          />
          <span className="input-group-text" onClick={newPass.toggle}>
            <i className={`fa-solid ${newPass.icon} eye-icon`}></i>
          </span>
        </div>
      </div>
      <div className="mb-3">
        <label htmlFor="oldpass" className="form-label">
          Confirm Password :
        </label>
        <div className="input-group">
          <input
            value={formData.confirmpass}
            onChange={handleChange}
            id="confirmpass"
            type={confirmPass.type}
            placeholder="Enter Old Password"
            className="form-control"
          />
          <span className="input-group-text" onClick={confirmPass.toggle}>
            <i className={`fa-solid ${confirmPass.icon} eye-icon`}></i>
          </span>
        </div>
      </div>
      <button
        type="submit"
        className="btn btn-primary change-password"
        id="change-password"
      >
        Change Password
      </button>
    </form>
  );
}

export default PassResetForm;
