import React from "react";
import "./Projects.css";
import projects from "../data/projects.js";
import useReveal from "../lib/useReveal.js";
import Button from "../components/ui/Button.jsx";
import { ArrowUpRight } from "lucide-react";

export default function Projects({ limit, variant = "preview", onViewAll }) {
  useReveal();

  const visibleProjects = typeof limit === "number" ? projects.slice(0, limit) : projects;
  const hasMoreProjects = visibleProjects.length < projects.length;
  const headingLabel = variant === "full"
    ? `All work / 01-${String(projects.length).padStart(2, "0")}`
    : "Selected work / 01-05";

  return (
    <section id="projects" className={`reveal projects-section projects-section--${variant}`}>
      <div className="projects-heading">
        <div>
          <p className="eyebrow">{headingLabel}</p>
          <h2 className="display-heading">
            {variant === "full" ? "All projects." : "Things I've built."}
          </h2>
        </div>
        {hasMoreProjects && (
          <Button
            href="/projects"
            onClick={(event) => {
              event.preventDefault();
              onViewAll?.();
            }}
          >
            View all projects <ArrowUpRight size={15} />
          </Button>
        )}
      </div>
      <div id="projectsGrid" className="projects">
        {visibleProjects.map((p) => {
          const liveLinks = (p.links || []).filter((link) => link.href && link.href !== "#");
          const hasPendingLinks = (p.links || []).some((link) => !link.href || link.href === "#");

          return (
            <article key={p.title} className="project" data-skills={(p.skills || []).join("|")}>
              <div className="pcard">
                <ArrowUpRight className="project-arrow" size={20} />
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
