import Toggle from "./Toggle";
import { useNavigate } from "react-router-dom";

function AccountSecurity() {
  const navigate = useNavigate();

  const resetNavigate = () => {
    navigate("/passwordReset");
  };

  return (
    <div className="card settings-card mb-4">
      <div className="card-body">
        <div className="d-flex align-items-center heading-text mb-2">
          <i className="fa-solid fa-shield-halved"></i>
          <h5 className="acc-heading">Account Security</h5>
        </div>
        <hr className="hr-line" />
        <div className="d-flex align-items-center justify-content-between">
          <div className="password-text-div">
            <strong>Password Management</strong>
            <p>
              Last changed <span id="changed-date"></span>
            </p>
          </div>
          <button
            onClick={resetNavigate}
            id="changepass-btn"
            className="btn btn-outline-light"
          >
            Change Password
          </button>
        </div>

        <hr className="hr-line" />
        <div className="d-flex align-items-center justify-content-between">
          <div className="verification-text-div">
            <strong className="strong-text">
              Two-Factor Authentication(2FA)
            </strong>
            <p>Add an extra layer of security to your account</p>
          </div>

          <Toggle />
        </div>
      </div>
    </div>
  );
}

export default AccountSecurity;
