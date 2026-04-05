import { Link } from "react-router-dom";




function JobDetailsHead({applications,id}) {


  const selectedJobs = applications.find((app)=> String(app.id) === String(id.id));


  return (
    <>
      <div className="row">
        <div className="col-12">
          <p className="details-div" id="applied-company">
            <span className="span-text">Application /</span> {selectedJobs.companyName}
          </p>
        </div>
      </div>
      <div className="row">
        <div className="col-12 col-md-6 company-column">
          <div className="company-title">
            <h4 className="company-name" id="company">
              {selectedJobs.companyName}
            </h4>
            <small className="applied-date" id="applied-date">
              {selectedJobs.appliedDate}
            </small>
            <button id="menu-btn" className="menu-btn d-md-none">
              <i className="fa-solid fa-bars"></i>
            </button>
          </div>
        </div>
        <div className="col-12 col-md-6">
          <div className="text-end">
            <Link to={selectedJobs.applyLink} id="open-link" className="btn btn-success">
              Open Application
            </Link>
            <Link className="btn btn-secondary" to="aapplications">
              Back
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default JobDetailsHead;
