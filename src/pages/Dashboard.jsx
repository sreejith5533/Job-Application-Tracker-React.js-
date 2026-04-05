import DashboardHeading from "../components/DashboardHeading";
import Sidebar from "../components/Sidebar";
import { useContext } from "react";
import { ApplicationContext } from "../context/ApplicationContext";
import { UserContext } from "../context/UserContext";
import StatusContainer from "../components/StatusContainer";
import UpcomingDead from "../components/UpcomingDead";
import RecentActivity from "../components/RecentActivity";

import "../assets/styles/Dashboard.css";

function DashboardPage() {
  const { applications } = useContext(ApplicationContext);
  const { user } = useContext(UserContext);
  return (
    <div className="dashboard-page">
      <Sidebar />
      <main className="dashboard-main-div">
        <DashboardHeading user={user} />
        <StatusContainer />
        <UpcomingDead applications={applications} />
        <RecentActivity />
      </main>
    </div>
  );
}

export default DashboardPage;
