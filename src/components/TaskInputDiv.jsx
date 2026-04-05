import { useState } from "react";

function TaskInputDiv({ selectedDate, events, setEvents, setSelectedDate }) {
  const [input, setInput] = useState("");

  const handleAddTask = () => {
    if (!selectedDate || !input.trim()) return;

    const key = selectedDate.toISOString().split("T")[0];
    

    setEvents((prev) => ({
      ...prev,
      [key]: [...(prev[key] || []), { text: input, type: "task" }],
    }));

    setInput("");
  };

  return (
    <div className="row mt-3">
      <div className="col-12">
        <div className="event-div" id="event-div">
          <div className="heading-div">
            <h5 className="sub-heading">
              Add Task for 
              <span id="event-date" className="event-date">
                {selectedDate ? selectedDate.toDateString() : "Select a Date"}
              </span>
              <span id="event-month"> February</span>
            </h5>
            <button className="cancel-event" onClick={() => setSelectedDate(null)}>
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
          <div className="input-div d-flex">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="form-control"
              type="text"
              placeholder="Enter Your Task for that Day"
            />
            <button onClick={handleAddTask} className="btn btn-primary">
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaskInputDiv;

