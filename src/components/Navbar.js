import React, { useState } from "react";

function Navbar({ currentPage, setPage }) {
  const [open, setOpen] = useState(false);

  const go = (target) => {
    setPage(target);
    setOpen(false);
  };

  const linkClass = (page) =>
    "nav-link" + (currentPage === page ? " nav-link-active" : "");

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button className="nav-logo" onClick={() => go("home")}>
          <div className="logo-icon">CL</div>
          <div className="logo-text">
            <div className="logo-text-main">CampusLife</div>
            <div className="logo-text-sub">Focus. Plan. Succeed.</div>
          </div>
        </button>

       
        <nav className="nav-desktop">
          <button className={linkClass("home")} onClick={() => go("home")}>
            Home
          </button>
          <button className={linkClass("about")} onClick={() => go("about")}>
            About
          </button>
          <button className={linkClass("courses")} onClick={() => go("courses")}>
            Courses
          </button>

         
          <button
            className={linkClass("performance")}
            onClick={() => go("performance")}
          >
            Student Performance
          </button>

          <button className={linkClass("tips")} onClick={() => go("tips")}>
            Study Tips
          </button>
          <button className={linkClass("contact")} onClick={() => go("contact")}>
            Contact
          </button>

          <button className="nav-cta" onClick={() => go("dashboard")}>
            Open Dashboard
          </button>
        </nav>

        <button
          className="nav-toggle"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          <span className="nav-toggle-line" />
          <span className="nav-toggle-line" />
        </button>
      </div>

     
      {open && (
        <nav className="nav-mobile">
          <button className={linkClass("home")} onClick={() => go("home")}>
            Home
          </button>
          <button className={linkClass("about")} onClick={() => go("about")}>
            About
          </button>
          <button className={linkClass("courses")} onClick={() => go("courses")}>
            Courses
          </button>

         
          <button
            className={linkClass("performance")}
            onClick={() => go("performance")}
          >
            Student Performance
          </button>

          <button className={linkClass("tips")} onClick={() => go("tips")}>
            Study Tips
          </button>
          <button className={linkClass("contact")} onClick={() => go("contact")}>
            Contact
          </button>

          <button
            className="nav-cta nav-cta-mobile"
            onClick={() => go("dashboard")}
          >
            Open Dashboard
          </button>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
