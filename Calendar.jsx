import React, { useState } from "react";
import "./Calendar.css";

function Calendar() {
  const [selectedDate, setSelectedDate] = useState(null);

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const events = [
    { date: "2025-10-15", title: "Team Meeting", description: "Discuss project status" },
    { date: "2025-10-16", title: "Code Review", description: "Review pull requests" },
    { date: "2025-10-20", title: "Presentation", description: "Final project demo" },
  ];

  const handleClick = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    setSelectedDate(dateStr);
  };

  const filteredEvents = events.filter((e) => e.date === selectedDate);

  return (
    <div className="calendar-container">
      <h2>
        {today.toLocaleString("default", { month: "long" })} {year}
      </h2>

      <div className="day-names">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="day-name">
            {day}
          </div>
        ))}
      </div>

      <div className="days-grid">
        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
          const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const isSelected = selectedDate === dateStr;
          return (
            <button
              key={day}
              className={`day-button ${isSelected ? "selected" : ""}`}
              onClick={() => handleClick(day)}
            >
              {day}
            </button>
          );
        })}
      </div>

      {selectedDate && (
        <div className="event-section">
          <h3>Events on {selectedDate}</h3>
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event, index) => (
              <div key={index} className="event-item">
                <strong>{event.title}</strong> – {event.description}
              </div>
            ))
          ) : (
            <p>No events on this date.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default Calendar;
