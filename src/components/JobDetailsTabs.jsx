import { useState } from "react";
import { useNavigate } from "react-router-dom";

function JobDetailsTabs({ applications, id }) {
  const navigate = useNavigate();

  const selectedJobs = applications.find(
    (app) => String(app.id) === String(id.id),
  );

  if (!selectedJobs) {
    return <p className="text-white">No job found</p>;
  }

  const {
    companyName,
    role,
    status,
    appliedDate,
    deadline,
    hiringManager,
    email,
    resume,
    applyLink,
    noteText,
    coverletter,
    timeline,
  } = selectedJobs;

  const [activeTab, setActiveTab] = useState("tab1");

  const handleEdit = () => {
    navigate(`/editapplications/${selectedJobs.id}`);
  };

  return (
    <div className="row mt-3">
      <div className="col-12">
        <ul className="nav nav-tabs tabs-ul" role="tablist">
          <li className="nav-item">
            <button
              className={activeTab === "tab1" ? "nav-link active" : "nav-link"}
              onClick={() => setActiveTab("tab1")}
              type="button"
            >
              Details
            </button>
          </li>
          <li className="nav-item">
            <button
              className={activeTab === "tab2" ? "nav-link active" : "nav-link"}
              onClick={() => setActiveTab("tab2")}
              type="button"
            >
              Notes
            </button>
          </li>
          <li className="nav-item">
            <button
              className={activeTab === "tab3" ? "nav-link active" : "nav-link"}
              onClick={() => setActiveTab("tab3")}
              type="button"
            >
              TimeLine
            </button>
          </li>
        </ul>
      </div>
      <div className="col-12 mt-4">
        <div className="tab-content">
          <div
            className={activeTab === "tab1" ? "tab-pane active" : "d-none"}
            id="tab1"
          >
            <div className="application-info">
              <h4 className="application-heading">Application Details</h4>
              <hr />
              <div className="row">
                <div className="col-4 info">Company</div>
                <div className="col-8 d-info company-name">
                  {companyName}
                </div>
              </div>
              <hr />
              <div className="row">
                <div className="col-4 info">Role</div>
                <div className="col-8 role d-info" id="role">
                  {role}
                </div>
              </div>
              <hr />
              <div className="row">
                <div className="col-4 info">Status</div>
                <div className="col-8  d-info status" id="status">
                  {status}
                </div>
              </div>
              <hr />
              <div className="row">
                <div className="col-4 info">Source</div>
                <div className="col-8  d-info">{appliedDate}</div>
              </div>
            </div>
            <div className="contact-info mt-4">
              <h4 className="contact-heading">Contact Information</h4>
              <hr />
              <div className="row">
                <div className="col-4 info">Hiring Manager</div>
                <div className="col-8" id="hiring-manager">
                  {hiringManager ? (
                    hiringManager
                  ) : (
                    <p className="no-hiring-manager">No Hiring Manager Added</p>
                  )}
                </div>
              </div>
              <hr />
              <div className="row">
                <div className="col-4 info">Email</div>
                <div className="col-8 text-white" id="user-email">
                  {email ? email : <p className="no-email">No Email Added</p>}
                </div>
              </div>
            </div>
            <div className="attachments-info mt-4">
              <h4 className="attachments-heading">Attachments</h4>
              <div className="col-12 mt-4">
                <div className="resume-info">
                  <button className="file-btn">
                    <i className="fa-regular fa-file fa-xl"></i>
                  </button>
                  {resume ? (
                    <>
                      <a
                        href={resume}
                        target="_blank"
                        className="resume-text text-white"
                        id="resume"
                        rel="noopener noreferrer"
                      >
                        View Resume
                      </a>
                      <a
                        href={resume}
                        download="Resume.pdf"
                        className="resume-text text-white"
                      >
                        Download Resume
                      </a>
                    </>
                  ) : (
                    <span className="text-muted no-resume-text">No Resume Uploaded</span>
                  )}
                </div>
                <div className="cover-info mt-3">
                  <button className="file-btn">
                    <i className="fa-regular fa-file fa-xl"></i>
                  </button>
                  {coverletter ? (
                    <>
                      <a
                        href={coverletter}
                        target="_blank"
                        className="resume-text text-white"
                        id="cover-letter"
                        rel="noopener noreferrer"
                      >
                        View Cover Letter
                      </a>
                      <a
                        href={coverletter}
                        download="CoverLetter.pdf"
                        className="resume-text text-white"
                      >
                        Download Cover Letter
                      </a>
                    </>
                  ) : (
                    <span className="text-muted no-cover-text">No Cover Letter Uploaded</span>
                  )}
                </div>
              </div>
            </div>
            <div className="col-12">
              <div className="mt-4 text-end">
                <button
                  onClick={handleEdit}
                  className="btn btn-primary me-1"
                  id="edit-application"
                >
                  <i className="fa-regular fa-pen-to-square"></i>
                  <span className="edit-text">Edit</span>
                </button>
                <button className="btn btn-danger" id="delete-application">
                  <i className="fa-regular fa-trash-can"></i>
                  <span className="delete-text">Delete</span>
                </button>
              </div>
            </div>
          </div>
          <div
            className={activeTab === "tab2" ? "tab-pane active" : "d-none"}
            id="tab2"
          >
            <p id="note-text" className="note-text">
              {noteText}
            </p>
          </div>
          <div
            className={activeTab === "tab3" ? "tab-pane active" : "d-none"}
            id="tab3"
          >
            <div id="timeline-container" className="row">
              {timeline && timeline.length > 0 ? (
                timeline
                  .slice()
                  .reverse()
                  .map((item, i) => {
                    let message = "";
                    let statusClass = "";

                    if (item.status === "applied") {
                      statusClass = "status-applied ";
                      message = "Applied";
                    } else if (item.status === "interviewing") {
                      statusClass = "status-interview";
                      message = "Moved to Interview Stage";
                    } else if (item.status === "status-offer") {
                      statusClass = "status-offer";
                      message = "Received Offer";
                    } else {
                      statusClass = "status-rejected";
                      message = "Rejected";
                    }

                    return (
                      <div className="timeline-item" key={i}>
                        <span className={`dot ${statusClass}`}></span>
                        <div
                          className={`timeline-content ${i === 0 ? "latest" : ""}`}
                        >
                          <p className={`statusClass`}>{message}</p>
                          <span className="date-text">{item.date}</span>
                        </div>
                      </div>
                    );
                  })
              ) : (
                <div className="no-timeline">
                  <i className="fa-solid fa-circle-question"></i>
                  <p className="text-white">No Timeline Found</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JobDetailsTabs;
