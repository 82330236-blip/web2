import React from "react";

function PageHeader({ kicker, title, subtitle }) {
  return (
    <header className="page-header slide-fade">
      {kicker && <div className="page-kicker">{kicker}</div>}
      <h1 className="page-title">{title}</h1>
      {subtitle && <p className="page-subtitle">{subtitle}</p>}
    </header>
  );
}

export default PageHeader;
