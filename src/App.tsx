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
    <div className="relative min-h-screen bg-night">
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
      <footer className="border-t border-hair">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 md:flex-row md:justify-between md:px-10">
          <p className="label !text-[0.62rem] text-mute">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="label !text-[0.62rem] text-mute/60">React · Tailwind · Framer Motion</p>
        </div>
      </footer>
    </div>
  );
}
