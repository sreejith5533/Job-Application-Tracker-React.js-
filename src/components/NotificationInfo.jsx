import Toggle from "./Toggle";

function NotificationInfo() {
  return (
    <div className="card settings-card mb-4">
      <div className="card-body">
        <div className="notification-div d-flex align-items-center">
          <i className="fa-solid fa-bell"></i>
          <h5 className="sub-heading">Notifications</h5>
        </div>
        <hr className="hr-line" />
        <div className="email-div d-flex align-items-center justify-content-between">
          <div className="text-icon-div d-flex align-items-center mt-3">
            <i className="fa-solid fa-envelope"></i>
            <div className="text-div">
              <strong className="strong-text">Email Notifications</strong>
              <p className="email-info">
                Receive weekly summaries and application status updates
              </p>
            </div>
          </div>
          <Toggle />
        </div>

        <div className="email-div d-flex align-items-center justify-content-between">
          <div className="text-icon-div d-sflex align-items-center mt-3">
            <i className="fa-regular fa-clone"></i>
            <div className="text-div">
              <strong className="strong-text">Push Notifications</strong>
              <p className="email-info">
                Get instant alerts for interview requests.
              </p>
            </div>
          </div>
          <Toggle />
        </div>
      </div>
    </div>
  );
}

export default NotificationInfo;
