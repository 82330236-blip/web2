import React, { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import StatBadge from "../components/StatBadge";
import ProgressBar from "../components/ProgressBar";
import { courses as baseCourses } from "../data/courses";

const STORAGE_KEY_TASKS = "campuslife_tasks";
const STORAGE_KEY_HOURS = "campuslife_hours";
const STORAGE_KEY_COURSES = "campuslife_courses";

function Home({ onOpenDashboard, onExploreCourses }) {
  const [metrics, setMetrics] = useState({
    activeCourses: baseCourses.length,
    assignmentsDue: 0,
    studyFocus: "Java · Circuits",
    plannedStudy: 0,
    completion: 0,
    completedTasks: 0,
    totalTasks: 0
  });

  useEffect(() => {
    try {
      // Courses: read from localStorage if available
      let activeCourses = baseCourses.length;
      const storedCourses = window.localStorage.getItem(STORAGE_KEY_COURSES);
      if (storedCourses) {
        const parsed = JSON.parse(storedCourses);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Use the stored list as the single source of truth
          activeCourses = parsed.length;
        }
      }

      // Tasks: used for assignments + progress + focus
      let tasks = [];
      const storedTasks = window.localStorage.getItem(STORAGE_KEY_TASKS);
      if (storedTasks) {
        const parsed = JSON.parse(storedTasks);
        if (Array.isArray(parsed)) {
          tasks = parsed;
        }
      }

      const totalTasks = tasks.length;
      const completedTasks = tasks.filter((t) => t.done).length;
      const assignmentsDue = tasks.filter((t) => !t.done).length;
      const completion =
        totalTasks === 0
          ? 0
          : Math.round((completedTasks / totalTasks) * 100);

      const focusCourses = Array.from(
        new Set(
          tasks
            .filter((t) => !t.done && t.course)
            .map((t) => String(t.course).trim())
            .filter(Boolean)
        )
      );
      const studyFocus =
        focusCourses.length === 0
          ? "Stay consistent"
          : focusCourses.slice(0, 2).join(" · ");

      // Hours: weekly study time
      let plannedStudy = 0;
      const storedHours = window.localStorage.getItem(STORAGE_KEY_HOURS);
      if (storedHours) {
        const parsed = JSON.parse(storedHours);
        if (parsed && typeof parsed.weekTotal === "number") {
          plannedStudy = parsed.weekTotal;
        } else if (parsed && parsed.weekTotal) {
          plannedStudy = Number(parsed.weekTotal) || 0;
        }
      }

      setMetrics({
        activeCourses,
        assignmentsDue,
        studyFocus,
        plannedStudy,
        completion,
        completedTasks,
        totalTasks
      });
    } catch {
      // ignore storage errors and keep defaults
    }
  }, []);

  const {
    activeCourses,
    assignmentsDue,
    studyFocus,
    plannedStudy,
    completion,
    completedTasks,
    totalTasks
  } = metrics;

  return (
    <div className="page page-home">
      <section className="hero">
        <div className="hero-main slide-fade">
          <PageHeader
            kicker="Smart student workspace"
            title="All your courses, tasks and exams in one calm dashboard."
            subtitle="CampusLife helps you organize assignments, see upcoming exams, and visualize your weekly progress — without any logins or complex setup."
          />
          <div className="hero-actions">
            <button className="btn-primary" onClick={onOpenDashboard}>
              Open my dashboard
            </button>
            <button className="btn-secondary" onClick={onExploreCourses}>
              Explore my courses
            </button>
          </div>
          <div className="hero-meta">
            <span>• No account required</span>
            <span>• Data stored locally in your browser</span>
          </div>
        </div>

        <div className="hero-card slide-fade">
          <div className="hero-card-header">
            <span className="badge-soft">Today overview</span>
            <span className="hero-chip">Week 8 · Fall 2025</span>
          </div>
          <div className="hero-card-body">
            <div className="hero-grid">
              <StatBadge label="Active courses" value={activeCourses} />
              <StatBadge
                label="Assignments due this week"
                value={assignmentsDue}
                tone="warm"
              />
              <StatBadge label="Study focus today" value={studyFocus} />
              <StatBadge
                label="Planned study time"
                value={`${plannedStudy.toFixed(1)} hrs`}
                tone="cool"
              />
            </div>
            <div className="hero-progress">
              <div className="hero-progress-header">
                <span>Today&apos;s progress</span>
                <span className="hero-progress-percent">
                  {completion}%
                </span>
              </div>
              <ProgressBar value={completion} />
              <p className="hero-progress-caption">
                {totalTasks === 0
                  ? "No tasks yet. Add a few assignments on the dashboard to get started."
                  : `Youve already completed ${completedTasks} out of ${totalTasks} tasks on your list. Keep going!`}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-columns">
        <div className="card slide-fade">
          <h2 className="card-title">Everything you need for the semester</h2>
          <p className="card-text">
            CampusLife is your lightweight companion during the semester. Keep
            track of assignments, exams, and study sessions in one place so you
            don&apos;t have to flip between apps, screenshots, and notes.
          </p>
          <ul className="bullet-list">
            <li>Organize tasks by course and due date.</li>
            <li>See how many days remain until your next exam.</li>
            <li>Log your daily study hours and monitor your trend.</li>
          </ul>
        </div>
        <div className="card card-muted slide-fade">
          <h3 className="card-title">Made for front-end only</h3>
          <p className="card-text">
            This project is built entirely with React and browser storage. No
            backend, no authentication, and no database — perfect for CSCI426
            Phase 1.
          </p>
          <p className="card-tagline">
            Clean code. Modern UI. Smooth interactions.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;
