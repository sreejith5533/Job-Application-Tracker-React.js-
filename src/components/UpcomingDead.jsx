

function UpcomingDead({ applications }) {

  const today = new Date();
  
  const upcoming = applications.filter((app)=> new Date(app.deadline) > today).sort((a, b) => new Date(a.deadline) - new Date(b.deadline)).slice(0, 3);


  

  return (
    <div className="card mt-5">
      <div className="card-body upcoming-card">
        <h5 className="upcoming-headline">Upcoming Deadlines</h5>
        <div className="table-responsive">
          <table className="table custom-table">
            <colgroup>
              <col style={{width: "25%"}}/>
              <col style={{width: "25%"}}/>
              <col style={{width: "25%"}}/>
              <col style={{width: "25%"}}/>
            </colgroup>
            <thead>
              <tr>
                <th scope="col" className="text-center">
                  Company
                </th>
                <th scope="col" className="text-center">
                  Position
                </th>
                <th scope="col" className="text-center">
                  Deadline
                </th>
                <th scope="col" className="text-center">
                  Status
                </th>
              </tr>
            </thead>
            <tbody id="table-body" className="upcoming-table">
              {upcoming.map((app, index) => (
                <tr key={index}>
                  <td className="text-center">{app.companyName}</td>
                  <td className="text-center">{app.role}</td>
                  <td className="text-center">{app.deadline}</td>
                  <td className="text-center">{app.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}




export default UpcomingDead;