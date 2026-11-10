import React from "react";
import { Bar, Pie } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale,
 BarElement, ArcElement, Tooltip, Legend);






function PerformanceResults({ result, form }) {
  if (!result || !form) {
    return (
      <div className="page">
        <h1 className="page-title">No Data</h1>
        <p className="page-subtitle">Please enter data first.</p>
      </div>
    );
  }

  const math = Number(form.math_score);
  const reading = Number(form.reading_score);
  const writing = Number(form.writing_score);
  const attendance = Number(form.attendance_rate);
  const studyHours = Number(form.study_hours);

  const barData = {
    labels: ["Math", "Reading", "Writing"],
    datasets: [
      {
        label: "Scores",
        data: [math, reading, writing],
        backgroundColor: [
          "rgba(99,102,241,0.7)",
          "rgba(167,139,250,0.7)",
          "rgba(52,211,153,0.7)"
        ],
        borderRadius: 8
      }
    ]
  };

  const pieData = {
    labels: ["Attendance", "Absence"],
    datasets: [
      {
        label: "Attendance",
        data: [attendance, 100 - attendance],
        backgroundColor: ["rgba(34,197,94,0.8)", "rgba(239,68,68,0.8)"]
      }
    ]
  };

  const gaugeData = {
    labels: ["Studied", "Remaining"],
    datasets: [
      {
        data: [studyHours, Math.max(0, 20 - studyHours)],
        backgroundColor: ["rgba(59,130,246,0.9)", "rgba(30,41,59,0.5)"],
        circumference: 180,
        rotation: 270,
        borderWidth: 0
      }
    ]
  };

  return (
    <div className="page">
      <h1 className="page-title">Prediction Results</h1>
      <p className="page-subtitle">
        Here is a full breakdown of the student's academic performance.
      </p>

      <div className="perf-result" style={{ borderColor: result.color }}>
        <h2 style={{ color: result.color }}>{result.status}</h2>
        <p>Predicted Score: {result.score}/100</p>
        <p style={{ opacity: 0.7 }}>Student: {form.name}</p>
      </div>

      <div className="results-grid">

     
        <div className="chart-card">
          <h3>Score Breakdown</h3>
          <Bar data={barData} />
        </div>

        <div className="chart-card">
          <h3>Attendance Overview</h3>
          <Pie data={pieData} />
        </div>

      
        <div className="chart-card">
          <h3>Study Hours Level</h3>
          <Pie data={gaugeData} />
          <p style={{ textAlign: "center", opacity: 0.8 }}>
            {studyHours} / 20 hours recommended
          </p>
        </div>
      </div>
    </div>
  );
}

export default PerformanceResults;