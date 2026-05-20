import React from "react";
import publications from "../data/publications";
import Button from "../components/ui/Button.jsx";
import useReveal from "../lib/useReveal.js";

export default function Publications() {
  useReveal();

  return (
    <section id="publications" className="tile card span-6 reveal">
      <h2 className="h2">Conferences & Publications</h2>
      <p className="p">
        Research work presented at international conferences, focused on applied machine learning and financial systems.
      </p>

      <div className="grid gap">
        {publications.map((pub, i) => {
          const liveLinks = (pub.links || []).filter((link) => link.href && link.href !== "#");
          const hasPendingLinks = (pub.links || []).some((link) => !link.href || link.href === "#");

          return (
            <div key={i} className="project-card">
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
                      {link.label}
                    </Button>
                  ))}
                </div>
              )}

              {hasPendingLinks && (
                <p className="small muted">Paper link will be added once the publication URL is live.</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
