import Sidebar from "../components/Sidebar";
import { useParams } from "react-router-dom";
import "../assets/styles/jobdetails.css";
import JobDetailsHead from "../components/JobDetailsHead";
import JobDetailsTabs from "../components/JobDetailsTabs";
import { useContext } from "react";
import { ApplicationContext } from "../context/ApplicationContext";

function JobDetails() {

  const { applications } = useContext(ApplicationContext);

  const id = useParams();
  console.log(id);
  return (
    <>
      <Sidebar />
      <main className="job-details-main">
        <div className="container">
          <JobDetailsHead applications={applications} id={id} />
          <JobDetailsTabs applications={applications} id={id} />
        </div>
      </main>
    </>
  );
}

export default JobDetails;
