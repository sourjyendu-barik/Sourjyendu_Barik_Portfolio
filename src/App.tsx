import { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
//import Philosophy from "./components/Philosophy";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
//import ResumeModal from "./components/ResumeModal";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  // const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Smooth scroll helper to avoid custom CSS hacks
  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(sectionId);
    }
  };

  // Set up scroll listener (ScrollSpy) to dynamically set active section as user scrolls
  useEffect(() => {
    //const sections = ["hero", "work", "tech-stack", "philosophy", "contact"];
    const sections = ["hero", "work", "tech-stack", "contact"];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120; // offset for navbar h-16 or h-20

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const offsetTop = el.offsetTop;
          const offsetHeight = el.offsetHeight;

          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-background text-on-background font-sans overflow-x-hidden min-h-screen selection:bg-system-blue selection:text-white">
      {/* Noise overlay for the 'Quiet Premium' physical material texture */}
      <div className="noise-overlay" />

      {/* Main Navigation Header */}
      <Header onNavigate={handleNavigate} activeSection={activeSection} />

      {/* Main Single-Page Sections */}
      <main className="pt-20">
        <Hero
          onNavigate={handleNavigate}
          // onResumeClick={() => setIsResumeOpen(true)}
        />
        <Projects />
        <TechStack />
        {/* <Philosophy /> */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Modal: Detailed interactive Resume with print options */}
      {/* <AnimatePresence>
        {isResumeOpen && (
          <ResumeModal
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
          />
        )}
      </AnimatePresence> */}
    </div>
  );
}
