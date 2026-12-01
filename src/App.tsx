import About from "./components/About";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import CursorGlow from "./components/CursorGlow";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import ScrollProgress from "./components/ScrollProgress";
import { profile } from "./data";

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink">
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Certificates />
        <About />
        <Contact />
      </main>
      <footer className="border-t border-line py-8 text-center text-xs text-white/35">
        © {new Date().getFullYear()} {profile.name} · Hecho con React, Tailwind y Framer Motion
      </footer>
    </div>
  );
}
