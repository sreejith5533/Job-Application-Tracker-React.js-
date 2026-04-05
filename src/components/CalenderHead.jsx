import { useState } from "react";

function CalenderHead({ currentMonth, setCurrentMonth, currentyear }) {
  const monthName = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const handlePrevMonth = () => {
    const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    setCurrentMonth(prevMonth);
  };

  const handleNextMonth = () => {
    const nextMonth = currentMonth === 11 ? 0 : currentMonth + 1;
    setCurrentMonth(nextMonth);
  };

  const currentMonthBtn = ()=>{
    setCurrentMonth(new Date().getMonth());
  }

  return (
    <>
      <div className="row">
        <div className="col-12 col-md-6 head-column">
          <div className="main-heading">
            <h5 className="sub-heading">Manage Your Interview and Deadlines</h5>
            <button id="menu-btn" className="menu-btn d-md-none">
              <i className="fa-solid fa-bars"></i>
            </button>
          </div>
        </div>
        <div className="col-12 col-md-6 d-flex gap-3 radio-column">
          <div className="radio-inputs">
            <label className="radio" data-id="month-tab">
              <input type="radio" name="radio" />
              <span className="name">Month</span>
            </label>
            <label className="radio" data-id="week-tab">
              <input type="radio" name="radio" />
              <span className="name">Week</span>
            </label>

            <label className="radio" data-id="day-tab">
              <input type="radio" name="radio" defaultChecked />
              <span className="name">Day</span>
            </label>
          </div>
          <button className="btn btn-primary" id="add-event">
            <i className="fa-solid fa-plus"></i>
            <span className="addevent-text">Add Event</span>
          </button>
        </div>
      </div>
      <hr className="hr-line" />
      <div className="row">
        <div className="col-12 col-lg-6 parent">
          <div className="box">
            <button onClick={currentMonthBtn} className="today" id="today-btn">
              Today
            </button>
          </div>
          <div className="icon-div d-flex box">
            <button onClick={handlePrevMonth} id="left-icon" className="icon">
              <i className="fa-solid fa-angle-left fa-2x"></i>
            </button>
            <button onClick={handleNextMonth} id="right-icon" className="icon">
              <i className="fa-solid fa-angle-right fa-2x"></i>
            </button>
          </div>
          <div className="month-yr-div d-flex box">
            <p className="month" id="month">
              {monthName[currentMonth]}
            </p>
            <p className="year" id="year">
              {currentyear}
            </p>
          </div>
        </div>
        <div className="col-12 col-lg-6">
          <div className="sketch-div">
            <div className="sketch-item" data-type="interview">
              <div className="interview-dot"></div>
              <p className="sketch-text">Interview</p>
            </div>
            <div className="sketch-item" data-type="deadline">
              <div className="deadline-dot"></div>
              <p className="sketch-text">Deadline</p>
            </div>
            <div className="sketch-item" data-type="followup">
              <div className="follow-dot"></div>
              <p className="sketch-text follow">Follow-up</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default CalenderHead;
