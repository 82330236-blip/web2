import React, { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import { courses as baseCourses } from "../data/courses";

const STORAGE_KEY_COURSES = "campuslife_courses";

function Courses() {
  const [courses, setCourses] = useState(baseCourses);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY_COURSES);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCourses(parsed);
          return;
        }
      }
      // Seed localStorage with the default semester courses on first load
      window.localStorage.setItem(
        STORAGE_KEY_COURSES,
        JSON.stringify(baseCourses)
      );
      setCourses(baseCourses);
    } catch {
      setCourses(baseCourses);
    }
  }, []);

  const handleDeleteCourse = (id) => {
    setCourses((prev) => {
      const updated = prev.filter((course) => course.id !== id);
      try {
        window.localStorage.setItem(
          STORAGE_KEY_COURSES,
          JSON.stringify(updated)
        );
      } catch {
        // ignore storage errors
      }
      return updated;
    });
  };

  return (
    <div className="page page-courses">
      <PageHeader
        kicker="Courses"
        title="All your semester courses in one place."
        subtitle="Review your core courses, labs, and electives for this semester. Extra courses you add from the dashboard also appear here."
      />

      <section className="section">
        <div className="courses-grid">
          {courses.map((course) => (
            <article key={course.id} className="course-card slide-fade">
              <header className="course-header">
                <div>
                  <div className="course-code">{course.code}</div>
                  <h2 className="course-name">{course.name}</h2>
                </div>
                <div className="course-type">
                  {course.type || "Course"}
                </div>
              </header>

              <dl className="course-meta">
                <div>
                  <dt>Instructor</dt>
                  <dd>{course.instructor || "TBA"}</dd>
                </div>
                <div>
                  <dt>Schedule</dt>
                  <dd>
                    {Array.isArray(course.days) && course.days.length > 0
                      ? course.days.join(" · ")
                      : course.days || "—"}
                  </dd>
                </div>
                <div>
                  <dt>Time</dt>
                  <dd>{course.time || "—"}</dd>
                </div>
              </dl>

              <footer className="course-footer">
                <span className="course-tag">
                  {course.semester || "Semester · Fall 2025"}
                </span>
                <button
                  type="button"
                  className="course-delete-btn"
                  onClick={() => handleDeleteCourse(course.id)}
                >
                  Delete
                </button>
              </footer>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Courses;
