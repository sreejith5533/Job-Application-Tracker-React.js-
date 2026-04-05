import Sidebar from "../components/Sidebar";
import CalenderHead from "../components/CalenderHead";
import Calendar from "../components/Calender";
import TaskInputDiv from "../components/TaskInputDiv";
import TaskLists from "../components/TaskLists";
import { useState, useEffect, use } from "react";
import "../assets/styles/Calender.css";

function CalendarPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());

  const [currentyear, setYear] = useState(new Date().getFullYear());

  const [selectedDate, setSelectedDate] = useState(() => {
    const storedDate = localStorage.getItem("selectedDate");

    if (!storedDate || storedDate === "null") return null;
    return new Date(storedDate);
  });

  useEffect(() => {
    if (selectedDate) {
      localStorage.setItem("selectedDate", selectedDate.toISOString());
    } else {
      localStorage.removeItem("selectedDate");
    }
  }, [selectedDate]);

  const [events, setEvents] = useState(() => {
    const storedEvents = localStorage.getItem("events");
    try {
      return storedEvents ? JSON.parse(storedEvents) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);
  return (
    <>
      <Sidebar />
      <main className="calender-main-div">
        <CalenderHead currentMonth={currentMonth} setCurrentMonth={setCurrentMonth} currentyear={currentyear}/>
        <Calendar
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          month={currentMonth}
          year={currentyear}
        />
        {selectedDate && (
          <TaskInputDiv
            selectedDate={selectedDate}
            events={events}
            setEvents={setEvents}
            setSelectedDate={setSelectedDate}
          />
        )}
        {events && <TaskLists events={events} selectedDate={selectedDate} setEvents={setEvents} />}
      </main>
    </>
  );
}

export default CalendarPage;
