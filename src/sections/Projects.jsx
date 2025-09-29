import React, { useEffect } from "react";
import "./Projects.css";
import projects from "../data/projects.js";
import useReveal from "../lib/useReveal.js";
import Button from "../components/ui/Button.jsx";
import Sticker from "../components/ui/Sticker.jsx";

export default function Projects() {
  useReveal();

  useEffect(() => {
    // ensure data-skills are present for filtering
    // (No-op here since we set them when rendering)
  }, []);

  return (
    <section id="projects" className="tile card span-6 reveal">
      <h2 className="h2">Projects <Sticker type="burst" size={16} /></h2>
      <div id="projectsGrid" className="projects">
        {projects.map((p) => (
          <article key={p.title} className="project" data-skills={(p.skills || []).join("|")}>
            <div className="pcard">
              <div className="title">{p.title}</div>
              <div className="meta">{p.meta}</div>
              <p>{p.blurb}</p>
              <div className="actions">
                {(p.links || []).map((l) => (
                  <Button key={l.label} href={l.href}>{l.label}</Button>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}


