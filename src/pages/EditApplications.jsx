import AddapplicationImg from "../components/AddapplicationImg";
import Sidebar from "../components/Sidebar";
import EditApplicationForm from "../components/EditApplicationForm";
import "../assets/styles/editapplication.css";
import  {useParams} from "react-router-dom";
import { useContext } from "react";
import { ApplicationContext } from "../context/ApplicationContext";
function EditApplications(){
  const {id} = useParams()
  const {applications} = useContext(ApplicationContext);

  const app = applications.find((app) => String(app.id) === String(id));
  console.log(app);

  return(
    <div className="edit-application-page">
      <Sidebar />
      <main className="main-content-app">
        <div className="container">
          <div className="row">
            <AddapplicationImg heading="Edit Applciation"/>
            <EditApplicationForm app={app} />
          </div>
        </div>
      </main>
    </div>
  )
}


export default EditApplications;