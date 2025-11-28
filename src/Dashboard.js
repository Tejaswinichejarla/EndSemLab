import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function Dashboard() {
  const { theme } = useContext(ThemeContext);

  const cardClass =
    theme === "light" ? "card" : "card card-dark";

  return (
    <main>
      <div className={cardClass}>
        <div className="card-title">Welcome, Student</div>
        <div className="card-subtitle">
          College: ABC Institute of Technology
        </div>
        <ul>
          <li>View Attendance</li>
          <li>Check Internal Marks</li>
          <li>View Timetable & Notices</li>
          <li>Exam Registration</li>
        </ul>
      </div>
    </main>
  );
}

export default Dashboard;