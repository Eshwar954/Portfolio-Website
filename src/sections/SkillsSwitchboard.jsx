import React, { useEffect, useMemo, useState } from "react";
import "./SkillsSwitchboard.css";
import skillGroups from "../data/skills.js";
import projectsData from "../data/projects.js";
import useReveal from "../lib/useReveal.js";

export default function SkillsSwitchboard() {
  useReveal();
  const [active, setActive] = useState(() => new Set());

  // Precompute counts for each skill (how many projects mention it)
  const skillCounts = useMemo(() => {
    const map = new Map();
    projectsData.forEach((p) => {
      (p.skills || []).forEach((s) => map.set(s, (map.get(s) || 0) + 1));
    });
    return map;
  }, []);

  // Apply highlight/dim to project cards elsewhere on the page
  useEffect(() => {
    const cards = Array.from(document.querySelectorAll("#projectsGrid .project"));
    if (!cards.length) return;

    const hasFilters = active.size > 0;
    cards.forEach((c) => {
      c.classList.add("dim");
      c.classList.remove("hit");
    });

    if (!hasFilters) {
      cards.forEach((c) => c.classList.remove("dim"));
      return;
    }

    const hits = cards.filter((c) => {
      const skills = (c.dataset.skills || "").split("|").filter(Boolean);
      for (const s of active) if (!skills.includes(s)) return false;
      return true;
    });

    hits.forEach((c) => {
      c.classList.remove("dim");
      c.classList.add("hit");
    });
  }, [active]);

  const toggle = (skill) => {
    setActive((prev) => {
      const next = new Set(prev);
      next.has(skill) ? next.delete(skill) : next.add(skill);
      return next;
    });
  };

  const clear = () => setActive(new Set());

  return (
    <section id="capabilities" className="tile card span-4 reveal">
      <header className="switchboard-head">
        <h2 className="h2">Stack Switchboard</h2>
        <p className="muted">Click to filter projects. Multi-select. Click again to clear.</p>
      </header>

      <div id="skillsPanel" className="switchboard">
        {skillGroups.map((group) => (
          <div className="sb-group" key={group.title}>
            <h3 className="sb-title">{group.title}</h3>
            <div className="sb-chips">
              {group.items.map((name) => {
                const count = skillCounts.get(name) || 0;
                const isActive = active.has(name);
                return (
                  <button
                    key={name}
                    type="button"
                    className={`skill-chip ${isActive ? "active" : ""}`}
                    onClick={() => toggle(name)}
                    aria-pressed={isActive}
                  >
                    <span className="label">{name}</span>
                    <span className="count">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="switchboard-footer">
        <button id="clearSkills" className="btn" onClick={clear}>Clear filters</button>
        <span id="activeSummary" className="muted">
          {active.size ? `Active: ${Array.from(active).join(", ")}` : "No filters active"}
        </span>
      </div>
    </section>
  );
}


