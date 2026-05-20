import React, { useMemo, useState } from "react";
import "./Roadmap.css";
import roadmapData from "../data/roadmap.js";
import useReveal from "../lib/useReveal.js";
import Sticker from "../components/ui/Sticker.jsx";

const STAGES = ["Now", "Next", "Later"];

export default function Roadmap() {
  useReveal();

  const [open, setOpen] = useState(null);
  const [activeTags, setActiveTags] = useState(new Set());

  const allTags = useMemo(() => {
    const set = new Set();
    roadmapData.forEach((item) => (item.tags || []).forEach((tag) => set.add(tag)));
    return Array.from(set).sort();
  }, []);

  const toggleTag = (tag) => {
    setActiveTags((prev) => {
      const next = new Set(prev);
      next.has(tag) ? next.delete(tag) : next.add(tag);
      return next;
    });
  };

  const filtered = useMemo(() => {
    if (!activeTags.size) return roadmapData;
    return roadmapData.filter((item) => (item.tags || []).some((tag) => activeTags.has(tag)));
  }, [activeTags]);

  return (
    <section className="tile card span-6 reveal" id="roadmap">
      <header className="rm-head">
        <h2 className="h2">Roadmap <Sticker type="burst" size={14} /></h2>
        <p className="muted">What I&apos;m working on and what&apos;s coming next.</p>
      </header>

      <div className="rm-filters">
        {allTags.map((tag) => {
          const isActive = activeTags.has(tag);
          return (
            <button
              key={tag}
              type="button"
              className={`rm-chip ${isActive ? "on" : ""}`}
              onClick={() => toggleTag(tag)}
              aria-pressed={isActive}
            >
              {tag}
            </button>
          );
        })}
        {!!activeTags.size && (
          <button type="button" className="rm-chip clear" onClick={() => setActiveTags(new Set())}>
            Clear
          </button>
        )}
      </div>

      <div className="rm-board">
        {STAGES.map((stage) => (
          <div key={stage} className="rm-col">
            <div className="rm-col-head">
              <span className="rm-dot" aria-hidden />
              <h3>{stage}</h3>
              <span className="rm-count">{filtered.filter((item) => item.stage === stage).length}</span>
            </div>

            <div className="rm-col-body">
              {filtered
                .filter((item) => item.stage === stage)
                .map((item, idx) => {
                  const id = `${stage}-${idx}-${item.title}`;
                  const isOpen = open === id;

                  return (
                    <article key={id} className={`rm-card ${isOpen ? "open" : ""}`}>
                      <button
                        type="button"
                        className="rm-card-head"
                        onClick={() => setOpen(isOpen ? null : id)}
                        aria-expanded={isOpen}
                      >
                        <div className="rm-title">{item.title}</div>
                        <div className="rm-eta">{item.eta}</div>
                        <span className="rm-toggle" aria-hidden>▸</span>
                      </button>
                      <div className="rm-card-body" style={{ maxHeight: isOpen ? 500 : 0 }}>
                        <p className="rm-detail">{item.detail}</p>
                        <div className="rm-tags">
                          {(item.tags || []).map((tag) => (
                            <span key={tag} className="rm-tag">{tag}</span>
                          ))}
                        </div>
                      </div>
                    </article>
                  );
                })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
