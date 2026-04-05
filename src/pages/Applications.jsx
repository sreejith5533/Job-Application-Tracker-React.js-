
import { useState ,useContext } from "react";
import Sidebar from "../components/Sidebar";
import ApplicationHead from "../components/ApplicationHead";
import ApplicationTable from "../components/ApplicationTable";

import { ApplicationContext } from "../context/ApplicationContext";

function Applications() {
  
  const { applications } = useContext(ApplicationContext);

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  return (
    <div className="application-page">
      <Sidebar />
      <main className="main-content-app">
        <div className="container">
          <ApplicationHead setFilter={setFilter} setSearch={setSearch} />
          <ApplicationTable applications={applications} filter={filter} search={search} />
        </div>
      </main>
    </div>
  );
}

export default Applications;
