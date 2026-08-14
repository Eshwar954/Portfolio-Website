import React from "react";
import "./Header.css";
import { useTheme } from "./theme-context.js";
import { ArrowUpRight, Moon, Sun } from "lucide-react";

export default function Header() {
  const { night, toggle } = useTheme();

  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <a className="brand" href="#intro" aria-label="Eshwar home">
           ESHWAR
        </a>
        <nav className="nav">
          <a className="nav-link" href="#intro">About</a>
          <a className="nav-link" href="#projects">Projects</a>
          <a className="nav-link" href="#publications">Research</a>
          <a className="nav-link" href="#blog">Blog</a>
          <a className="nav-link" href="#contact">Contact</a>
          <button className="toggle" type="button" onClick={toggle} aria-label="Toggle theme">
            {night ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </nav>
        <a className="header-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={15} /></a>
      </div>
    </header>
  );
}
