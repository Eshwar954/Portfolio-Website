import React from "react";
import "./Projects.css";
import projects from "../data/projects.js";
import useReveal from "../lib/useReveal.js";
import Button from "../components/ui/Button.jsx";
import Sticker from "../components/ui/Sticker.jsx";

export default function Projects() {
  useReveal();

  return (
    <section id="projects" className="tile card span-6 reveal">
      <h2 className="h2">Projects <Sticker type="burst" size={16} /></h2>
      <div id="projectsGrid" className="projects">
        {projects.map((p) => {
          const liveLinks = (p.links || []).filter((link) => link.href && link.href !== "#");
          const hasPendingLinks = (p.links || []).some((link) => !link.href || link.href === "#");

          return (
            <article key={p.title} className="project" data-skills={(p.skills || []).join("|")}>
              <div className="pcard">
                <div className="title">{p.title}</div>
                <div className="meta">{p.meta}</div>
                <p>{p.blurb}</p>

                {!!liveLinks.length && (
                  <div className="actions">
                    {liveLinks.map((link) => (
                      <Button key={link.label} href={link.href} target="_blank" rel="noreferrer">
                        {link.label}
                      </Button>
                    ))}
                  </div>
                )}

                {hasPendingLinks && (
                  <p className="small muted">Publication link available on request.</p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
