import React from "react";
import { ThemeProvider } from "./components/ThemeProvider.jsx";
import Header from "./components/Header.jsx"
import Projects from "./sections/Projects.jsx";
import Contact from "./sections/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ParallaxScene from "./components/ParallaxScene.jsx";
import Publications from "./sections/Publications.jsx";
import Intro from "./sections/Intro.jsx";
import Blog from "./sections/Blog.jsx";

export default function App() {
  return (
    <ThemeProvider>
      <ParallaxScene />
      <Header />
      <main className="container site-main">
        <Intro />
        <div className="section-grid">
          <Projects />
          <Contact />
        </div>
        <Publications />
        <Blog />
      </main>
      <Footer />
    </ThemeProvider>
  );
}
