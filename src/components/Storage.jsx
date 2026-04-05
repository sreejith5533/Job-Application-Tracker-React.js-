function Storage() {
  const exportData = () => {
    const data = {
      users: JSON.parse(localStorage.getItem("users")) || [],
      applications: JSON.parse(localStorage.getItem("values")) || [],
      user: JSON.parse(localStorage.getItem("user")) || [],
    };

    const jsonData = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonData], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "data.json";
    link.click();

    URL.revokeObjectURL(url);
  };

  const clearDatas = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete all data?",
    );

    if (!confirmDelete) return;

    localStorage.removeItem("users");
    localStorage.removeItem("values");
    localStorage.removeItem("user");
  };

  return (
    <div className="col-md-6 storage-colmn">
      <div className="card settings-card">
        <div className="card-body">
          <div className="storage-heading d-flex align-items-center">
            <i className="fa-solid fa-hdd"></i>
            <h5 className="sub-heading">Storage</h5>
          </div>
          <hr className="hr-line" />
          <div className="storage-body">
            <p className="s-text">Export your data or clear your workspace.</p>
            <div className="row w-100">
              <div className="col-6">
                <button
                  onClick={exportData}
                  id="export-data-btn"
                  className="download-btn btn btn-primary"
                >
                  <i className="fa-solid fa-download"></i>
                  <span className="download-text">Export Data</span>
                </button>
              </div>
              <div className="col-6 clear-btn-column">
                <button
                  id="clear-btn"
                  className="clear-btn d-flex btn btn-danger"
                  onClick={clearDatas}
                >
                  <i className="fa-regular fa-trash-can"></i>
                  <p className="clear-data text-white">Clear All Data</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Storage;
