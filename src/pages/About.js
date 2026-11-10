import React from "react";
import PageHeader from "../components/PageHeader";

function About() {
  return (
    <div className="page">
      <PageHeader
        kicker="About CampusLife"
        title="A calm space to run your semester."
        subtitle="CampusLife was designed as a front-end only web application to demonstrate responsive design, state management, and interactive UI using React."
      />

      <section className="section section-columns">
        <div className="card slide-fade">
          <h2 className="card-title">Project goals</h2>
          <p className="card-text">
            The main goal of CampusLife is to help students bring order to
            their university life. From managing courses and assignments to
            counting down to exams, the interface focuses on clarity and ease of use.
          </p>
          <ul className="bullet-list">
            <li>Practice modern React component architecture.</li>
            <li>Design a responsive layout that works on mobile and desktop.</li>
            <li>Create a dynamic dashboard page using React state and localStorage.</li>
          </ul>
        </div>
        <div className="card card-muted slide-fade">
          <h3 className="card-title">Technologies used</h3>
          <p className="card-text">
            CampusLife is implemented using:
          </p>
          <ul className="bullet-list">
            <li>ReactJS for building reusable UI components.</li>
            <li>useState and useEffect for managing application state.</li>
            <li>CSS for a custom, animated, responsive design.</li>
            <li>Browser localStorage for simple persistence.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}

export default About;
