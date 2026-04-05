import logo from "../assets/images/logo.png";
import "../assets/styles/registration.css";
import { Link } from "react-router-dom";
function RegistrationHeader({ text, buttonText, showButton,path }) {
  return (
    <header className="header">
      <nav className="navbar">
        <div className="container-fluid">
          <div className="logo-div">
            <Link className="navbar-brand" href="/">
              <img className="logo-image" src={logo} alt="logo-img" />
              <span className="logo-text">Job Tracker</span>
            </Link>
          </div>
          <div className="login-btn-div">
            <p>{text}</p>
            {showButton && (
              <Link to={path} className="btn btn-primary">
                {buttonText}
                <i className="fa-solid fa-arrow-right"></i>
              </Link>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

export default RegistrationHeader;
