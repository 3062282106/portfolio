import AgentSection from "./components/agent/AgentSection.jsx";
import ImageLightbox from "./components/ImageLightbox.jsx";
import Nav from "./components/Nav.jsx";
import { useReveal } from "./hooks/useReveal.js";
import HeroSection, { ProjectBackground } from "./sections/HeroSection.jsx";
import InternshipSection from "./sections/InternshipSection.jsx";
import MainCase from "./sections/MainCase.jsx";
import MoreWork from "./sections/MoreWork.jsx";
import "./portfolio.css";
import "./editorial.css";
import "./case-study.css";

/**
 * 作品集根组件 — 组装各区块
 */
export default function App() {
  const root = useReveal();
  return (
    <div ref={root} id="top">
      <Nav />
      <main>
        <HeroSection />
        <InternshipSection />
        <ProjectBackground />
        <MainCase />
        <AgentSection />
        <MoreWork />
      </main>
      <ImageLightbox />
    </div>
  );
}
