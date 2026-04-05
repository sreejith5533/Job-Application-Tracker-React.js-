import { Link } from "react-router-dom";
import EmptyApplications from "./EmptyApplications";

function ApplicationTable({ applications, filter ,search}) {
  const filterJobs = applications.filter((app) => {
    const matchesFilter = filter === "all" || app.status === filter;

    const matchesSearch = app.companyName
      .toLowerCase()
      .includes(search.toLowerCase()) || app.role.toLowerCase().includes(search.toLowerCase())

    return matchesFilter && matchesSearch;
  });

  if (filterJobs.length === 0) {
    return <EmptyApplications />;
  }



  return (
    <div className="row mt-4">
      <div className="col-12 table-column">
        <div className="table-div table-responsive">
          <table id="application-table" className="w-100">
            <thead className="company-table">
              <tr>
                <th>Company</th>
                <th>Role</th>
                <th>Status</th>
                <th>Applied</th>
                <th>Deadline</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody className="tbody" id="application-body">
              {filterJobs.map((app, index) => (
                <tr key={index}>
                  <td>{app.companyName}</td>
                  <td>{app.role}</td>
                  <td>
                    <span className={`status-badge ${app.status}`}>
                      {app.status}
                    </span>
                  </td>
                  <td>{app.appliedDate}</td>
                  <td>{app.deadline}</td>
                  <td>
                    <div className="btns-div d-flex align-items-center">
                      <Link className="view-btn" to={`/jobDetails/${app.id}`}>
                        <i className="fa-solid fa-eye"></i>
                        <span>View</span>
                      </Link>

                      <Link
                        className="edit-btn d-flex align-items-center"
                        to={`/editapplications/${app.id}`}
                      >
                        <i className="fa-solid fa-pen-to-square"></i>
                        <p className="mb-0">Edit</p>
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ApplicationTable;
