import "../assets/styles/Calender.css";

function TaskLists({selectedDate,events,setEvents}) {
  const key = selectedDate ? selectedDate.toISOString().split("T")[0] : null;

  const tasks = key ? events[key] || [] : [];

  

  const handleDelete = (index) =>{
    if (!selectedDate) return;
    const key = selectedDate.toISOString().split("T")[0];
    setEvents(prev => ({
      ...prev,
      [key] : prev[key].filter((_,i) => i !== index)
    }))
  }


  if(!selectedDate || tasks.length === 0) return null;

  return (
    <div className="row mt-3 event-row">
      <div className="col-12">
        <div className="event-list-div">
          <h5 className="text-white">
            Tasks for <span id="event-date-heading">{selectedDate.toDateString()}</span>
          </h5>
          <ul id="event-list">
            {tasks.map((task, index) => (
              <li key={index} className="list-item event-list-item">
                <div className="list-item-div">
                  <div className={`sketch-dot ${task.type}`}></div>
                  <p className="task-name">{task.text}</p>
                </div>
                <div className="btn-div">
                  <button onClick={()=>handleDelete(index)}>
                    <i className="fa-solid fa-trash-can"></i>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default TaskLists;
