import React from "react";
import "./FloatingLines.css";

function FloatingLines({
  enabledWaves = ["top", "middle", "bottom"],
  lineCount = [12, 16, 20],
  lineDistance = [10, 8, 6],
  bendRadius = 4,
  bendStrength = -0.3,
  interactive = false,
  parallax = false,
}) {
  return (
    <div className="floating-bg">
      {enabledWaves.includes("top") && (
        <div className="floating-wave wave-top"></div>
      )}
      {enabledWaves.includes("middle") && (
        <div className="floating-wave wave-middle"></div>
      )}
      {enabledWaves.includes("bottom") && (
        <div className="floating-wave wave-bottom"></div>
      )}
    </div>
  );
}

export default FloatingLines;
