import Sidebar from "../components/Sidebar";

import AddapplicationImg from "../components/AddapplicationImg";
import "../assets/styles/addapplication.css";
import AddApplicationForm from "../components/addApplicationForm";


function Addapplication() {
  return (
    <>
      <Sidebar />
      <main className="main-content-div">
        <div className="container">
          <div className="row">
            <AddapplicationImg heading="Add New Application" />
            <AddApplicationForm  />
          </div>
        </div>
      </main>
    </>
  );
}

export default Addapplication;
