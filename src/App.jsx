import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ThemeProvider } from "./components/ThemeProvider.jsx";
import Header from "./components/Header.jsx";
import Projects from "./sections/Projects.jsx";
import Contact from "./sections/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ParallaxScene from "./components/ParallaxScene.jsx";
import Publications from "./sections/Publications.jsx";
import Intro from "./sections/Intro.jsx";
import Blog from "./sections/Blog.jsx";

const homeSections = ["intro", "projects", "publications", "blog", "contact"];
const MotionMain = motion.main;

function getCurrentPage() {
  if (window.location.pathname === "/blog") return "blog";
  return window.location.pathname === "/projects" ? "projects" : "home";
}

function HomePage({ onNavigate }) {
  return (
    <MotionMain
      key="home"
      className="container site-main page-shell"
      initial={{ opacity: 0, x: -46 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -46 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
    >
      <Intro />
      <div className="section-grid">
        <Projects limit={5} onViewAll={() => onNavigate("projects")} />
        <Contact />
      </div>
      <Publications />
      <Blog limit={3} onViewAll={() => onNavigate("blog")} />
    </MotionMain>
  );
}

function ProjectsPage({ pageKey, children }) {
  return (
    <MotionMain
      key={pageKey}
      className="container site-main page-shell projects-page-grid"
      initial={{ opacity: 0, x: 64 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 64 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionMain>
  );
}

export default function App() {
  const [page, setPage] = useState(getCurrentPage);
  const [activeSection, setActiveSection] = useState(() => (
    getCurrentPage() === "home" ? window.location.hash.slice(1) || "intro" : getCurrentPage()
  ));
  const [pendingScroll, setPendingScroll] = useState("");

  const navigate = useCallback((target) => {
    if (target === "projects") {
      window.history.pushState(null, "", "/projects");
      setPage("projects");
      setActiveSection("projects");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (target === "blog") {
      window.history.pushState(null, "", "/blog");
      setPage("blog");
      setActiveSection("blog");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const section = target || "intro";
    window.history.pushState(null, "", `/#${section}`);
    setPage("home");
    setActiveSection(section);
    setPendingScroll(section);
  }, []);

  useEffect(() => {
    function onPopState() {
      const nextPage = getCurrentPage();
      setPage(nextPage);
      setActiveSection(nextPage === "home" ? window.location.hash.slice(1) || "intro" : nextPage);
    }

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (page !== "home" || !pendingScroll) return;

    requestAnimationFrame(() => {
      document.getElementById(pendingScroll)?.scrollIntoView({ behavior: "smooth", block: "start" });
      setPendingScroll("");
    });
  }, [page, pendingScroll]);

  useEffect(() => {
    if (page !== "home") return undefined;
    if (pendingScroll) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.08, 0.2, 0.45] },
    );

    homeSections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [page, pendingScroll]);

  return (
    <ThemeProvider>
      <ParallaxScene />
      <Header activeSection={activeSection} onNavigate={navigate} />
      <AnimatePresence mode="wait" initial={false}>
        {page === "projects" && (
          <ProjectsPage pageKey="projects-page">
            <Projects variant="full" />
          </ProjectsPage>
        )}
        {page === "blog" && (
          <ProjectsPage pageKey="blog-page">
            <Blog variant="full" />
          </ProjectsPage>
        )}
        {page === "home" && <HomePage onNavigate={navigate} />}
      </AnimatePresence>
      <Footer />
    </ThemeProvider>
  );
}
