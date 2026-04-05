function Appearence({setTheme}) {
  return (
    <div className="col-md-6 settings-col">
      <div className="card settings-card">
        <div className="card-body">
          <div className="head-div">
            <i className="fa-solid fa-palette"></i>
            <h5 className="sub-heading">Appearance</h5>
          </div>
          <hr className="hr-line" />
          <div className="row">
            <p className="theme-text">Choose how JobTracker looks for you.</p>
            <div className="col-6">
              <div className="theme-light-btn theme-btn" data-theme="light-theme" onClick={()=>setTheme("light-theme")}>
                <i className="fa-solid fa-sun"></i>
                <p className="text-white">Light Mode</p>
              </div>
            </div>
            <div className="col-6">
              <div className="theme-dark-btn theme-btn" data-theme="dark-theme" onClick={()=>setTheme("dark-theme")}>
                <i className="fa-solid fa-moon"></i>
                <p>Dark Mode</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


export default Appearence;