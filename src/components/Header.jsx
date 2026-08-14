import React from "react";
import { motion } from "framer-motion";
import "./Header.css";
import { useTheme } from "./theme-context.js";
import { ArrowUpRight, Moon, Sun } from "lucide-react";

const navLinks = [
  { id: "intro", label: "About", href: "/#intro" },
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "publications", label: "Research", href: "/#publications" },
  { id: "blog", label: "Blog", href: "/blog" },
  { id: "contact", label: "Contact", href: "/#contact" },
];
const MotionSpan = motion.span;

export default function Header({ activeSection = "intro", onNavigate }) {
  const { night, toggle } = useTheme();

  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <a
          className="brand"
          href="/#intro"
          aria-label="Eshwar home"
          onClick={(event) => {
            event.preventDefault();
            onNavigate?.("intro");
          }}
        >
          ESHWAR
        </a>
        <nav className="nav">
          {navLinks.map((link) => {
            const active = activeSection === link.id;

            return (
              <a
                key={link.id}
                className="nav-link"
                href={link.href}
                aria-current={active ? "page" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate?.(link.id);
                }}
              >
                {active && (
                  <MotionSpan
                    className="nav-highlight"
                    layoutId="nav-highlight"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span>{link.label}</span>
              </a>
            );
          })}
          <button className="toggle" type="button" onClick={toggle} aria-label="Toggle theme">
            {night ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </nav>
        <a
          className="header-cta"
          href="/#contact"
          onClick={(event) => {
            event.preventDefault();
            onNavigate?.("contact");
          }}
        >
          Let&apos;s talk <ArrowUpRight size={15} />
        </a>
      </div>
    </header>
  );
}
