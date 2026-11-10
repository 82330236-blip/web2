import React, { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import ProgressBar from "../components/ProgressBar";

const STORAGE_KEY_TASKS = "campuslife_tasks";
const STORAGE_KEY_HOURS = "campuslife_hours";
const STORAGE_KEY_EXAMS = "campuslife_exams";
const STORAGE_KEY_COURSES = "campuslife_courses";

function loadFromStorage(key, fallback) {
  try {
    const stored = window.localStorage.getItem(key);
    if (!stored) return fallback;
    return JSON.parse(stored);
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function Dashboard() {
  const [tasks, setTasks] = useState(() =>
    loadFromStorage(STORAGE_KEY_TASKS, [])
  );
  const [hours, setHours] = useState(() =>
    loadFromStorage(STORAGE_KEY_HOURS, { today: "", weekTotal: 0 })
  );
  const [exams, setExams] = useState(() =>
    loadFromStorage(STORAGE_KEY_EXAMS, [
      { id: 1, course: "CSCI426", label: "Web Project Milestone", date: "" },
      { id: 2, course: "EE203", label: "Circuits II Midterm", date: "" }
    ])
  );

  const [taskForm, setTaskForm] = useState({
    title: "",
    course: "",
    due: "",
    priority: "Medium"
  });

  const [courseForm, setCourseForm] = useState({
    code: "",
    name: "",
    instructor: "",
    days: "",
    time: "",
    type: "Elective"
  });
  const [courseSaved, setCourseSaved] = useState(false);

  useEffect(() => {
    saveToStorage(STORAGE_KEY_TASKS, tasks);
  }, [tasks]);

  useEffect(() => {
    saveToStorage(STORAGE_KEY_HOURS, hours);
  }, [hours]);

  useEffect(() => {
    saveToStorage(STORAGE_KEY_EXAMS, exams);
  }, [exams]);

  const [newExam, setNewExam] = useState({
    course: "",
    label: "",
    date: ""
  });



  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleDeleteExam = (id) => {
    setExams((prev) => prev.filter((ex) => ex.id !== id));
  };



  const handleNewExamChange = (e) => {
    const { name, value } = e.target;
    setNewExam((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddExam = (e) => {
    e.preventDefault();
    if (!newExam.course.trim() || !newExam.label.trim()) return;
    const examToAdd = {
      id: Date.now(),
      course: newExam.course,
      label: newExam.label,
      date: newExam.date
    };
    setExams((prev) => [...prev, examToAdd]);
    setNewExam({ course: "", label: "", date: "" });
  };

  const handleTaskChange = (event) => {
    const { name, value } = event.target;
    setTaskForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleTaskSubmit = (event) => {
    event.preventDefault();
    if (!taskForm.title.trim() || !taskForm.course.trim() || !taskForm.due) {
      return;
    }
    const newTask = {
      id: Date.now(),
      ...taskForm,
      done: false
    };
    setTasks((prev) => [newTask, ...prev]);
    setTaskForm({
      title: "",
      course: "",
      due: "",
      priority: taskForm.priority
    });
  };

  const toggleTaskDone = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const handleHoursChange = (event) => {
    const { name, value } = event.target;
    setHours((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleHoursSubmit = (event) => {
    event.preventDefault();
    const todayValue = parseFloat(hours.today || "0");
    if (Number.isNaN(todayValue) || todayValue < 0) return;

    setHours((prev) => ({
      today: "",
      weekTotal: Number(prev.weekTotal || 0) + todayValue
    }));
  };

  const handleExamDateChange = (id, value) => {
    setExams((prev) =>
      prev.map((exam) => (exam.id === id ? { ...exam, date: value } : exam))
    );
  };

  const handleCourseChange = (event) => {
    const { name, value } = event.target;
    setCourseForm((prev) => ({
      ...prev,
      [name]: value
    }));
    setCourseSaved(false);
  };

  const handleCourseSubmit = (event) => {
    event.preventDefault();
    if (
      !courseForm.code.trim() ||
      !courseForm.name.trim() ||
      !courseForm.instructor.trim()
    ) {
      return;
    }

    const existing = loadFromStorage(STORAGE_KEY_COURSES, []);
    const newCourse = {
      id: Date.now(),
      ...courseForm
    };
    const updated = [...existing, newCourse];
    saveToStorage(STORAGE_KEY_COURSES, updated);

    setCourseForm((prev) => ({
      code: "",
      name: "",
      instructor: "",
      days: "",
      time: "",
      type: prev.type
    }));
    setCourseSaved(true);
  };


  const totalTasks = tasks.length;
  const doneTasks = tasks.filter((t) => t.done).length;
  const completion =
    totalTasks === 0 ? 0 : Math.round((doneTasks / totalTasks) * 100);
  const weekHours = Number(hours.weekTotal || 0);

  const focusCourses = Array.from(
    new Set(
      tasks
        .filter((t) => !t.done)
        .map((t) => (t.course || "").trim())
        .filter(Boolean)
    )
  );

  const daysUntil = (dateString) => {
    if (!dateString) return null;
    const today = new Date();
    const target = new Date(dateString);
    const diff = target.getTime() - today.getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days;
  };

  return (
    <div className="page">
      <PageHeader
        kicker="Dashboard"
        title="Today at a glance."
        subtitle="Use this dashboard to check your tasks, log study time, keep an eye on upcoming exams, and add extra courses to your semester."
      />

      <section className="section section-columns">
        <div className="card slide-fade">
          <h2 className="card-title">Task list</h2>
          <p className="card-text">
            Add assignments and mark them as completed as you move through the week.
          </p>

          <form className="form-inline" onSubmit={handleTaskSubmit}>
            <input
              className="form-input"
              type="text"
              name="title"
              placeholder="Assignment title"
              value={taskForm.title}
              onChange={handleTaskChange}
            />
            <input
              className="form-input"
              type="text"
              name="course"
              placeholder="Course"
              value={taskForm.course}
              onChange={handleTaskChange}
            />
            <input
              className="form-input"
              type="date"
              name="due"
              value={taskForm.due}
              onChange={handleTaskChange}
            />
            <select
              className="form-input"
              name="priority"
              value={taskForm.priority}
              onChange={handleTaskChange}
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
            <button type="submit" className="btn-primary btn-inline">
              Add task
            </button>
          </form>

          <ul className="task-list">
            {tasks.length === 0 && (
              <li className="task-empty">
                No tasks added yet. Start by adding one above.
              </li>
            )}

            {tasks.map((task) => (
              <li key={task.id} className="task-item">
                <label className="task-label">
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => toggleTaskDone(task.id)}
                  />
                </label>

                <span className="task-main">
                  <span
                    className={
                      "task-title" + (task.done ? " task-title-done" : "")
                    }
                  >
                    {task.title}
                  </span>

                  <span className="task-meta">
                    <span className="task-course">{task.course}</span>
                    <span className="task-dot">•</span>
                    <span className="task-due">
                      Due: {task.due || "Not set"}
                    </span>
                    <span
                      className={`task-priority task-priority-${task.priority.toLowerCase()}`}
                    >
                      {task.priority} priority
                    </span>
                  </span>
                </span>

               
                <button
                  className="btn-secondary"
                  onClick={() => handleDeleteTask(task.id)}
                  style={{ marginLeft: "1rem" }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="card card-dashboard-side slide-fade">
          <h2 className="card-title">Today&apos;s progress</h2>
          <p className="card-text">
            A quick summary of how your week is going so far.
          </p>

          <div className="dashboard-stat">
            <div className="dashboard-stat-header">
              <span>Task completion</span>
              <span className="dashboard-stat-value">{completion}%</span>
            </div>
            <ProgressBar value={completion} />
            <p className="dashboard-stat-caption">
              {doneTasks} of {totalTasks || 0} tasks completed.
            </p>
          </div>

          <div className="dashboard-stat">
            <div className="dashboard-stat-header">
              <span>Study hours this week</span>
              <span className="dashboard-stat-value">
                {weekHours.toFixed(1)} h
              </span>
            </div>
            <ProgressBar value={Math.min(100, (weekHours / 10) * 100)} />
            <p className="dashboard-stat-caption">
              Aim for 10 focused hours per week to stay ahead.
            </p>
          </div>

          <div className="dashboard-focus">
            <h3 className="dashboard-focus-title">Focus courses</h3>
            {focusCourses.length === 0 ? (
              <p className="dashboard-focus-empty">
                Add tasks with a course code to see focus courses here.
              </p>
            ) : (
              <ul className="dashboard-focus-list">
                {focusCourses.map((course) => (
                  <li key={course} className="dashboard-focus-pill">
                    {course}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      <section className="section section-columns">
        <div className="card slide-fade">
          <h2 className="card-title">Log today&apos;s study time</h2>
          <form className="form-inline" onSubmit={handleHoursSubmit}>
            <input
              className="form-input"
              type="number"
              min="0"
              step="0.25"
              name="today"
              value={hours.today}
              onChange={handleHoursChange}
              placeholder="Hours studied today"
            />
            <button type="submit" className="btn-secondary btn-inline">
              Add to weekly total
            </button>
          </form>
        </div>

        <div className="card slide-fade">
          <h2 className="card-title">Upcoming exams</h2>

          <form className="form-inline" onSubmit={handleAddExam}>
            <input
              className="form-input"
              type="text"
              name="course"
              placeholder="Course (e.g., MATH201)"
              value={newExam.course}
              onChange={handleNewExamChange}
            />
            <input
              className="form-input"
              type="text"
              name="label"
              placeholder="Exam title"
              value={newExam.label}
              onChange={handleNewExamChange}
            />
            <input
              className="form-input"
              type="date"
              name="date"
              value={newExam.date}
              onChange={handleNewExamChange}
            />
            <button type="submit" className="btn-primary btn-inline">
              Add exam
            </button>
          </form>

          <ul className="exam-list">
            {exams.map((exam) => {
              const days = daysUntil(exam.date);
              let label = "Select a date";
              if (days != null) {
                if (days > 0) label = `${days} day${days !== 1 ? "s" : ""} left`;
                else if (days === 0) label = "Today";
                else label = "Date has passed";
              }

              return (
                <li key={exam.id} className="exam-item">
                  <div className="exam-main">
                    <div className="exam-course">
                      {exam.course} · {exam.label}
                    </div>
                    <div className="exam-status">{label}</div>
                  </div>

                  <input
                    type="date"
                    className="form-input exam-input"
                    value={exam.date}
                    onChange={(event) =>
                      handleExamDateChange(exam.id, event.target.value)
                    }
                  />

                  <button
                    className="btn-secondary"
                    onClick={() => handleDeleteExam(exam.id)}
                  >
                    Delete
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="card slide-fade">
          <h2 className="card-title">Add an extra course</h2>

          <form className="form-inline" onSubmit={handleCourseSubmit}>
            <input
              className="form-input"
              type="text"
              name="code"
              value={courseForm.code}
              onChange={handleCourseChange}
              placeholder="Code (e.g., MATH201)"
            />
            <input
              className="form-input"
              type="text"
              name="name"
              value={courseForm.name}
              onChange={handleCourseChange}
              placeholder="Course name"
            />
            <input
              className="form-input"
              type="text"
              name="instructor"
              value={courseForm.instructor}
              onChange={handleCourseChange}
              placeholder="Instructor"
            />
            <input
              className="form-input"
              type="text"
              name="days"
              value={courseForm.days}
              onChange={handleCourseChange}
              placeholder="Days"
            />
            <input
              className="form-input"
              type="text"
              name="time"
              value={courseForm.time}
              onChange={handleCourseChange}
              placeholder="Time"
            />
            <select
              className="form-input"
              name="type"
              value={courseForm.type}
              onChange={handleCourseChange}
            >
              <option>Core</option>
              <option>Elective</option>
              <option>Lab</option>
              <option>University</option>
            </select>
            <button type="submit" className="btn-primary btn-inline">
              Add course
            </button>
          </form>

          {courseSaved && (
            <p className="form-success" style={{ marginTop: "0.5rem" }}>
              Course saved. Open the Courses page to see it.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
