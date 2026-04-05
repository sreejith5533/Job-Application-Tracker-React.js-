function DashboardHeading({user}) {
  return (
    <div className="text-div">
      <div className="heading-div">
        <h2 className="dashboard-text">Dashboard</h2>
        <small className="welcome-text">Welcome, {user?.name || "User"}</small>
      </div>
      <button id="menu-btn" className="menu-btn d-md-none">
        <i className="fa-solid fa-bars"></i>
      </button>
    </div>
  );
}


export default DashboardHeading;