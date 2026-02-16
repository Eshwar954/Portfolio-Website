import React from "react";
import { ThemeProvider } from "./components/ThemeProvider.jsx";
import Header from "./components/Header.jsx";
import Intro from "./sections/Intro.jsx";
import Roadmap from "./sections/Roadmap.jsx";
import SkillsSwitchboard from "./sections/SkillsSwitchboard.jsx";
import Projects from "./sections/Projects.jsx";
import Contact from "./sections/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ParallaxScene from "./components/ParallaxScene.jsx";
import Publications from "./sections/Publications.jsx";

export default function App() {
  return (
    <ThemeProvider>
      <ParallaxScene />
      <Header />
      <main className="container bento">
        <Intro />             {/* span-6 */}
        <SkillsSwitchboard /> {/* span-6 */}
        <Contact />           {/* span-6 */}

        <Projects />          {/* span-6 */}
        <Publications />      {/* span-6 */}
        <Roadmap />           {/* span-6 */}

      </main>
      <Footer />
    </ThemeProvider>
  );
}
