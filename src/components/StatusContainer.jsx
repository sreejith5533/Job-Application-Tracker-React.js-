import { ApplicationContext } from "../context/ApplicationContext";
import { useContext, useEffect } from "react";

function StatusContainer() {
  const { applications } = useContext(ApplicationContext);


  let total = applications.length;
  let active = applications.filter((app) => app.status === "applied").length;
  let interview = applications.filter(
    (app) => app.status === "interviewing",
  ).length;

  return (
    <div className="row g-3 mt-4">
      <div className="col-md-4">
        <div className="total-application status-div">
          <p>Total Application</p>
          <h4 id="tot-application">{total}</h4>
        </div>
      </div>
      <div className="col-md-4">
        <div className="active-application status-div">
          <p>Active Application</p>
          <h4 id="active-application">{active}</h4>
        </div>
      </div>
      <div className="col-md-4">
        <div className="interview-application status-div">
          <p>Interview Scheduled</p>
          <h4 id="interview-schedule">{interview}</h4>
        </div>
      </div>
    </div>
  );
}

export default StatusContainer;
