import React from "react";

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span>© {year} CampusLife. All rights reserved.</span>
        <span className="footer-note">
          Developed By (Campuslife ) Front-End Project CSCI426.
        </span>
      </div>
    </footer>
  );
}

export default Footer;
