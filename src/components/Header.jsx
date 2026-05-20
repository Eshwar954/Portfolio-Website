import React from "react";
import "./Header.css";
import { useTheme } from "./theme-context.js";

export default function Header() {
  const { night, toggle } = useTheme();

  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <a className="brand" href="#">Eshwar</a>
        <nav className="nav">
          <a className="nav-link" href="#intro">Intro</a>
          <a className="nav-link" href="#capabilities">Skills</a>
          <a className="nav-link" href="#projects">Projects</a>
          <a className="nav-link" href="#publications">Research</a>
          <a className="nav-link" href="#contact">Contact</a>
          <button className="toggle" type="button" onClick={toggle} aria-label="Toggle theme">
            <span className="ico sun" aria-hidden />
            <span className="ico moon" aria-hidden />
            <span className="toggle-label">{night ? "Light" : "Dark"}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
