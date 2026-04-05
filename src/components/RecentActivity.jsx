import { useContext, useState, useEffect } from "react";
import { ApplicationContext } from "../context/ApplicationContext";

function RecentActivity() {
  const { applications } = useContext(ApplicationContext);

  const [allEvents, setAllEvents] = useState([]);

  useEffect(() => {
    let events = [];

    applications.forEach((app) => {
      if (app.timeline && app.timeline.length > 0) {
        app.timeline.forEach((event) => {
          events.push({
            company: app.companyName,
            role: app.role,
            status: event.status,
            date: event.date,
          });
        });
      }
    });

    const sortedEvents = events
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 3);
    setAllEvents(sortedEvents);
  }, [applications]);

  const getText = (status) => {
    if (status === "applied") return "Applied to";
    if (status === "interviewing") return "Interviewing with";
    if (status === "offer") return "Received Offer from";
    if (status === "rejected") return "Rejected from";
    return status + "at";
  };

  return (
    <div class="card">
      <div class="card-body recent-card">
        <h5 class="recent-heading">Recent Activity</h5>

        <div class="timeline" id="recent-timeline">
          {allEvents.map((event, index) => (
            <div
              key={index}
              className="timeline-item d-flex align-items-center"
            >
              <div className="timeline-icon">
                <i className="fa-solid fa-briefcase"></i>
              </div>

              <div className="timeline-content">
                <p className="timeline-text">
                  {getText(event.status)} <strong>{event.company}</strong>
                </p>
                <small className="timeline-date">{event.date}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}



export default RecentActivity; 