import { useState } from "react";
import "./App.css";
import Hero from "./Hero/Hero";
import About from "./about/About";
import Project from "./projects/Projects";
import Contact from "./contact/Contact";
import Skills from "./Skills/Skills";
import Navbar from "./Navbar/Navbar";
import Footer from "./Footer/Footer";
import Experience from "./Experience/Experience";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Navbar />

      <main className="pt-20">
        <Hero />
        <Skills />
        <Project />
        <Experience />
        <Contact />
        <Footer />
      </main>
    </>
  );
}

export default App;
