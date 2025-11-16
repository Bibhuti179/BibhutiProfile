import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ThemeSwitcher from "./components/ThemeSwitcher";
import TechnicalTools from "./components/TechnicalTools";
import Internship from "./components/nternship";

const App = () => {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [dark]);

  return (
    <div className="bg-background text-text dark:bg-gray-900 dark:text-white transition-colors">

      <Navbar dark={dark} setDark={setDark} />

      <ThemeSwitcher />

      <Hero dark={dark} setDark={setDark} />

      <About />
      <Education />
      <Skills />
      <TechnicalTools/>
      <Projects />
      <Internship/>
      <Certifications />
      <Experience />
      
      <Contact />
      
      
      

      <Footer />
    </div>
  );
};

export default App;
