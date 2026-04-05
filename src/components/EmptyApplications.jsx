import { Link } from "react-router-dom";
import "../assets/styles/emptyapplications.css";


function EmptyApplications() {
  return (
    <div className="row">
      <div className="col-12">
        <div id="empty-state" className="empty-wrapper text-center py-5">
          <div className="application-details-card">
            <i className="fa-solid fa-folder-open empty-icon"></i>
            <h2>No Applications Found</h2>
            <p className="subtitle mb-2 text-center">Start tracking your job applications</p>
            <Link to="/addapplication" className="btn btn-primary">
              Add Your First Application
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}


export default EmptyApplications;
