import React, { useMemo, useState } from "react";
import "./Roadmap.css";
import roadmapData from "../data/roadmap.js";
import useReveal from "../lib/useReveal.js";
import Sticker from "../components/ui/Sticker.jsx";

const STAGES = ["Now", "Next", "Later"];

export default function Roadmap(){
  useReveal();

  const [open, setOpen] = useState(null);         // which card is open
  const [activeTags, setActiveTags] = useState(new Set()); // tag filters

  const allTags = useMemo(() => {
    const s = new Set();
    roadmapData.forEach(r => (r.tags || []).forEach(t => s.add(t)));
    return Array.from(s).sort();
  }, []);

  const toggleTag = (t) => {
    setActiveTags(prev => {
      const next = new Set(prev);
      next.has(t) ? next.delete(t) : next.add(t);
      return next;
    });
  };

  const filtered = useMemo(() => {
    if (!activeTags.size) return roadmapData;
    return roadmapData.filter(r => (r.tags || []).some(t => activeTags.has(t)));
  }, [activeTags]);

  return (
    <section className="tile card span-6 reveal" id="roadmap">
      <header className="rm-head">
        <h2 className="h2">Roadmap <Sticker 
         size={14} /></h2>
        <p className="muted">What I'm working on and what's coming next.</p>
      </header>

      {/* tag filters */}
      <div className="rm-filters">
        {allTags.map(tag => {
          const on = activeTags.has(tag);
          return (
            <button
              key={tag}
              type="button"
              className={`rm-chip ${on ? "on" : ""}`}
              onClick={() => toggleTag(tag)}
              aria-pressed={on}
            >
              {tag}
            </button>
          );
        })}
        {!!activeTags.size && (
          <button className="rm-chip clear" onClick={() => setActiveTags(new Set())}>
            Clear
          </button>
        )}
      </div>

      <div className="rm-board">
        {STAGES.map(stage => (
          <div key={stage} className="rm-col">
            <div className="rm-col-head">
              <span className="rm-dot" aria-hidden />
              <h3>{stage}</h3>
              <span className="rm-count">{filtered.filter(i => i.stage === stage).length}</span>
            </div>

            <div className="rm-col-body">
              {filtered
                .filter(i => i.stage === stage)
                .map((item, idx) => {
                  const id = `${stage}-${idx}-${item.title}`;
                  const isOpen = open === id;
                  return (
                    <article key={id} className={`rm-card ${isOpen ? "open" : ""}`}>
                      <button className="rm-card-head" onClick={() => setOpen(isOpen ? null : id)} aria-expanded={isOpen}>
                        <div className="rm-title">{item.title}</div>
                        <div className="rm-eta">{item.eta}</div>
                        <span className="rm-toggle" aria-hidden>▸</span>
                      </button>
                      <div className="rm-card-body" style={{ maxHeight: isOpen ? 500 : 0 }}>
                        <p className="rm-detail">{item.detail}</p>
                        <div className="rm-tags">
                          {(item.tags || []).map(t => <span key={t} className="rm-tag">{t}</span>)}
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
