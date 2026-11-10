import React from "react";

function StatBadge({ label, value, tone = "default" }) {
  return (
    <div className={`stat-badge stat-badge-${tone}`}>
      <div className="stat-badge-label">{label}</div>
      <div className="stat-badge-value">{value}</div>
    </div>
  );
}

export default StatBadge;
