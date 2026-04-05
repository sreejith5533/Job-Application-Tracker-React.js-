function SettingsHead({ onSave }) {
  return (
    <div className="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h5 className="settings-head mb-1">Settings</h5>
        <p className="text-secondary sub-text mb-0">
          Manage your profiles and account settings
        </p>
      </div>

      <div className="d-flex align-items-center gap-2">
        <button onClick={onSave} id="save-btn" className="btn btn-primary save-btn">
          Save Changes
        </button>

        <button id="menu-btn" className="menu-btn d-md-none">
          <i className="fa-solid fa-bars"></i>
        </button>
      </div>
    </div>
  );
}


export default SettingsHead;
