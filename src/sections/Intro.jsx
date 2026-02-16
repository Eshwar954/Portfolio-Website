import React from "react";
import "./Intro.css";
import Button from "../components/ui/Button.jsx";
import Sticker from "../components/ui/Sticker.jsx";
import useReveal from "../lib/useReveal.js";

export default function Intro() {
  useReveal();
  return (
    <section id="intro" className="tile card span-6 reveal">
      <div className="wiggle" aria-hidden="true"></div>
      <h1 className="h1">Hi, I’m Eshwar <Sticker type="star" size={18} /></h1>
      <p className="lead">
        Final-year Computer Science student building scalable backend and full-stack systems using Java, Python, and the MERN stack. Focused on secure architectures, efficient APIs, and real-world applications, with conference publications in financial fraud detection and time-series forecasting.      </p>
      <div className="actions">
        <Button href="#projects" className="primary">See Projects</Button>
        <Button href="#contact">Contact</Button>
        {/* Resume: uses your uploaded PDF */}
        <Button href="/assets/Eshwar_autoCV.pdf" target="_blank" rel="noreferrer">Resume</Button>
      </div>
    </section>
  );
}
