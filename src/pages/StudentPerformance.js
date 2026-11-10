import React, { useState } from "react";

function StudentPerformance({ setPage, setResultsData }) {
  const [form, setForm] = useState({
    student_id: "",
    name: "",
    gender: "",
    age: "",
    grade_level: "",
    math_score: "",
    reading_score: "",
    writing_score: "",
    attendance_rate: "",
    parent_education: "",
    study_hours: "",
    internet_access: "",
    lunch_type: "",
    extra_activities: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const predict = (e) => {
  e.preventDefault();


  let score = 0;

  
  if (form.math_score >= 70) score += 25;
  else if (form.math_score >= 50) score += 15;
  else score += 5;

  if (form.reading_score >= 70) score += 25;
  else if (form.reading_score >= 50) score += 15;
  else score += 5;

  if (form.writing_score >= 70) score += 25;
  else if (form.writing_score >= 50) score += 15;
  else score += 5;

  if (form.attendance_rate >= 90) score += 15;
  else if (form.attendance_rate >= 75) score += 8;
  else score += 2;

  if (form.study_hours >= 10) score += 10;
  else if (form.study_hours >= 5) score += 5;
  else score += 1;

  const status = score >= 60 ? "Pass" : "Fail";

  const resultData = {
    score,
    status,
    color: status === "Pass" ? "#22c55e" : "#ef4444"
  };

  setResultsData({
    result: resultData,
    form
  });

  setPage("performanceResults");
};

  const input = (label, name, type = "text") => (
    <div className="perf-input-group">
      <label>{label}</label>
      <input
        type={type}
        name={name}
        value={form[name]}
        onChange={handleChange}
        placeholder={label}
      />
    </div>
  );

  const select = (label, name, options) => (
    <div className="perf-input-group">
      <label>{label}</label>
      <select name={name} value={form[name]} onChange={handleChange}>
        <option value="">Select</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="page">
      <h1 className="page-title">Student Performance Prediction</h1>
      <p className="page-subtitle">
        Enter student details below.
      </p>

      <form className="perf-grid" onSubmit={predict}>
        {input("Student ID", "student_id")}
        {input("Name", "name")}
        {select("Gender", "gender", ["Male", "Female"])}
        {input("Age", "age", "number")}
        {input("Grade Level", "grade_level")}

        {input("Math Score", "math_score", "number")}
        {input("Reading Score", "reading_score", "number")}
        {input("Writing Score", "writing_score", "number")}

        {input("Attendance Rate (%)", "attendance_rate", "number")}
        {select("Parent Education", "parent_education", [
          "High School",
          "College",
          "Bachelor",
          "Master",
          "PhD"
        ])}

        {input("Study Hours / Week", "study_hours", "number")}
        {select("Internet Access", "internet_access", ["Yes", "No"])}
        {select("Lunch Type", "lunch_type", ["Standard", "Free/Reduced"])}
        {select("Extra Activities", "extra_activities", ["Yes", "No"])}

        <button
          type="submit"
          className="btn-primary"
          style={{ gridColumn: "1 / -1" }}
        >
          Predict
        </button>
      </form>
    </div>
  );
}

export default StudentPerformance;