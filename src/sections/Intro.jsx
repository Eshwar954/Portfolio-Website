import React from "react";
import "./Intro.css";
import Button from "../components/ui/Button.jsx";
import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Sparkles,
} from "lucide-react";
import useReveal from "../lib/useReveal.js";

export default function Intro() {
  useReveal();

  return (
    <section id="intro" className="hero reveal">
      <div className="hero-copy">
        <p className="eyebrow">
          <Sparkles size={15} /> Full-stack engineer · researcher · curious
          human
        </p>
        <h1 className="hero-heading">
          Hi, I&apos;m <span>Eshwar.</span>
          <br />I build things that <em>matter.</em>
        </h1>
        <p className="hero-lead">
          Computer Science Graduate building scalable backend and
          full-stack systems using Java, Python, and the MERN stack. Focused on
          secure architectures, efficient APIs, and real-world applications,
          with conference publications in financial fraud detection and
          time-series forecasting.
        </p>
        <div className="hero-actions">
          <Button href="#projects" className="primary">
            Explore my work <ArrowUpRight size={17} />
          </Button>
          <Button
            href="/assets/Eshwar_autoCV.pdf"
            target="_blank"
            rel="noreferrer"
          >
            View resume
          </Button>
        </div>
        <div className="hero-socials">
          <span>Find me around the web</span>
          <a
            href="https://github.com/Eshwar954"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/eshwarsai-k-79695a251/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a href="#contact" aria-label="Contact">
            <ArrowDownRight size={18} />
          </a>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="art-grid" />
        <div className="art-orbit orbit-one">
          <span />
        </div>
        <div className="art-orbit orbit-two">
          <span />
        </div>
        <div className="art-sun">
          E<span>.</span>
        </div>
        <div className="art-note">
          currently
          <br />
          <strong>building</strong>
        </div>
        <div className="art-sticker">
          001
          <br />
          <small>MAKE / SHIP / LEARN</small>
        </div>
      </div>
      <a className="hero-scroll" href="#projects">
        <span /> Scroll to explore
      </a>
    </section>
  );
}
