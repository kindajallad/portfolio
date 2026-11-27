import { useCallback, useMemo, useState } from 'react';
import { navItems } from './data/navigation';
import { projects } from './data/projects';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import Header from './components/navigation/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Contact from './components/sections/Contact';
import ProjectModal from './components/projects/ProjectModal';

const observedIds = navItems.map((n) => n.id);

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const active = useActiveSection(observedIds);

  const [openProjectId, setOpenProjectId] = useState(null);
  const openProject = useMemo(() => projects.find((p) => p.id === openProjectId) || null, [openProjectId]);
  const closeProject = useCallback(() => setOpenProjectId(null), []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header active={active} theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects onOpenProject={setOpenProjectId} />
        <Experience onOpenProject={setOpenProjectId} />
        <Contact />
      </main>
      <Footer />
      <ProjectModal project={openProject} onClose={closeProject} />
    </>
  );
}
