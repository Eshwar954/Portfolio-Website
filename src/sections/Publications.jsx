import React from "react";
import publications from "../data/publications";
import Button from "../components/ui/Button.jsx";
import useReveal from "../lib/useReveal.js";
import { ArrowUpRight, BookOpen } from "lucide-react";
import "./Publications.css";

export default function Publications() {
  useReveal();

  return (
    <section id="publications" className="publications-section reveal">
      <div className="publication-intro">
        <div>
          <p className="eyebrow"><BookOpen size={15} /> Research / 02</p>
          <h2 className="display-heading">Questions worth<br /><span>chasing.</span></h2>
        </div>
      </div>
      <div className="publication-list">
        {publications.map((pub, i) => {
          const liveLinks = (pub.links || []).filter((link) => link.href && link.href !== "#");
          const hasPendingLinks = (pub.links || []).some((link) => !link.href || link.href === "#");

          return (
            <div key={i} className="publication-card">
              <span className="publication-number">0{i + 1}</span>
              <div className="publication-content">
                <h3 className="h3">{pub.title}</h3>
              <p className="meta">{pub.venue}</p>
              <p className="p small">{pub.description}</p>

              <div className="tags">
                {pub.tags.map((tag, idx) => (
                  <span key={idx} className="tag">
                    {tag}
                  </span>
                ))}
              </div>

              {!!liveLinks.length && (
                <div className="actions">
                  {liveLinks.map((link, idx) => (
                    <Button
                      key={idx}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label} <ArrowUpRight size={14} />
                    </Button>
                  ))}
                </div>
              )}

              {hasPendingLinks && (
                <p className="small muted">Paper link will be added once the publication URL is live.</p>
              )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
