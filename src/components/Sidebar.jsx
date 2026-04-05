import {Link} from "react-router-dom"
import "../assets/styles/sidebar.css";
import logo from "../assets/images/logo.png";

function Sidebar() {
  return (
    <aside className="sidebar" id="sidebar">
      <div className="d-flex align-items-center">
        <img src={logo} alt="Logo" className="logo-image" />
        <span className="logo-text text-uppercase">Job Tracker</span>
      </div>
      <ul className="list-unstyled nav-menu">
        <li className="list-item" data-page="index">
          <i className="fa-solid fa-house"></i>
          <Link to="/">Dashboard</Link>
        </li>
        <li className="list-item" data-page="application">
          <i className="fa-solid fa-layer-group"></i>
          <Link to="/applications">Applications</Link>
        </li>
        <li className="list-item" data-page="calender">
          <i className="fa-solid fa-calendar"></i>
          <Link to="/calender">Calendar</Link>
        </li>
        <li className="list-item" data-page="settings">
          <i className="fa-solid fa-gear"></i>
          <Link to="/settings">Settings</Link>
        </li>
      </ul>
    </aside>
  );
}


export default Sidebar;