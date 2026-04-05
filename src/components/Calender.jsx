import { use, useEffect, useState } from "react";

function Calendar({ selectedDate, setSelectedDate, month, year }) {
  const [currentDate, setCurrentDate] = useState(() => {
    const stored = localStorage.getItem("currentDate");
    return stored ? new Date(stored) : new Date();
  });

  useEffect(() => {
    localStorage.setItem("currentDate", currentDate.toISOString());
  }, [currentDate]);

  const days = getDays();

  function getDays() {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const monthEndDay = new Date(year, month + 1, 0).getDay();

    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }

    if (monthEndDay !== 6) {
      for (let i = 0; i < 6 - monthEndDay; i++) {
        days.push(null);
      }
    }

    return days;
  }

  return (
    <>
      <div className="row mt-4">
        <div className="col-12 calender-column">
          <div className="calender-div">
            <div className="calender-head">
              <div className="week-day">SUN</div>
              <div className="week-day">MON</div>
              <div className="week-day">TUE</div>
              <div className="week-day">WED</div>
              <div className="week-day">THU</div>
              <div className="week-day">FRI</div>
              <div className="week-day">SAT</div>
            </div>

            <div id="calender" className="calender-grid">
              {days.map((day, index) => {
                const today = new Date();

                const isToday =
                  day === today.getDate() &&
                  month === today.getMonth() &&
                  year === today.getFullYear();

                return (
                  <div
                    key={index}
                    className={`day ${selectedDate && day === selectedDate.getDate() && month === selectedDate.getMonth() && year === selectedDate.getFullYear() ? "selected" : ""} ${isToday ? "today" : ""}`}
                    onClick={() => {
                      if (!day) return;
                      const clickedDate = new Date(year, month, day);

                      if (selectedDate && selectedDate.toDateString() === clickedDate.toDateString()){
                        setSelectedDate(null)
                      }
                      else{
                        setSelectedDate(clickedDate);
                      }
                    }}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Calendar;
