import React, { useState } from "react";
import PageHeader from "../components/PageHeader";
import { tips } from "../data/tips";

function Tips() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...new Set(tips.map((t) => t.category))];

  const filteredTips =
    filter === "All" ? tips : tips.filter((tip) => tip.category === filter);

  return (
    <div className="page">
      <PageHeader
        kicker="Study tips"
        title="Small habits, big impact."
        subtitle="Browse practical ideas to improve focus, memory, and energy throughout the semester."
      />

      <section className="section">
        <div className="tips-toolbar">
          <span className="tips-label">Filter by category:</span>
          <div className="tips-chips">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  "tips-chip" +
                  (category === filter ? " tips-chip-active" : "")
                }
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="tips-grid">
          {filteredTips.map((tip) => (
            <article key={tip.id} className="tip-card slide-fade">
              <div className="tip-category">{tip.category}</div>
              <h2 className="tip-title">{tip.title}</h2>
              <p className="tip-text">{tip.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Tips;
