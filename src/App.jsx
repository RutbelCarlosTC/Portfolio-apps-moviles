import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectFilters from './components/ProjectFilters';
import ProjectCard from './components/ProjectCard';
import ProjectModal from './components/ProjectModal';
import ArchitectureSpotlight from './components/ArchitectureSpotlight';
import TechStackSection from './components/TechStackSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { projectsData } from './data/projectsData';
import { CheckCircle2 } from 'lucide-react';
import './App.css';

export default function App() {
  // Theme state
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme-mode');
    return saved || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme-mode', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeTech, setActiveTech] = useState('Todas');

  // Selected project for modal
  const [selectedProject, setSelectedProject] = useState(null);

  // Toast notifications
  const [toasts, setToasts] = useState([]);

  const showToast = (message) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  // Filtered projects
  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      // Category match
      const categoryMatch =
        activeCategory === 'all' ||
        (activeCategory === 'playstore' ? Boolean(project.playStore) : project.category === activeCategory);

      // Technology match
      const techMatch =
        activeTech === 'Todas' ||
        (activeTech === 'Google Play'
          ? Boolean(project.playStore)
          : project.tech.includes(activeTech) ||
            project.techList.some((t) => t.toLowerCase().includes(activeTech.toLowerCase())));

      // Search match
      const query = searchQuery.trim().toLowerCase();
      const searchMatch =
        !query ||
        project.name.toLowerCase().includes(query) ||
        project.shortDesc.toLowerCase().includes(query) ||
        project.fullDesc.toLowerCase().includes(query) ||
        project.arch.toLowerCase().includes(query) ||
        project.techList.some((t) => t.toLowerCase().includes(query)) ||
        (Boolean(project.playStore) && (query.includes('play') || query.includes('store') || query.includes('google')));

      return categoryMatch && techMatch && searchMatch;
    });
  }, [searchQuery, activeCategory, activeTech]);

  const handleSelectByName = (name) => {
    const found = projectsData.find((p) => p.name.toLowerCase().includes(name.toLowerCase()));
    if (found) {
      setSelectedProject(found);
    }
  };

  const handleOpenContact = () => {
    const contactEl = document.getElementById('contacto');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreClick = () => {
    const projEl = document.getElementById('proyectos');
    if (projEl) {
      projEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app-container">
      <Navbar 
        theme={theme} 
        toggleTheme={toggleTheme} 
        onOpenContact={handleOpenContact} 
      />

      <main>
        <Hero onExploreClick={handleExploreClick} />

        <ProjectFilters
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          activeTech={activeTech}
          setActiveTech={setActiveTech}
          totalResults={filteredProjects.length}
          totalProjects={projectsData.length}
        />

        <section className="projects-section">
          <div className="content-wrapper">
            {filteredProjects.length > 0 ? (
              <div className="projects-grid">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={setSelectedProject}
                  />
                ))}
              </div>
            ) : (
              <div 
                style={{ 
                  textAlign: 'center', 
                  padding: '4rem 1rem', 
                  background: 'var(--bg-card)', 
                  borderRadius: '24px', 
                  border: '1px solid var(--border-subtle)' 
                }}
              >
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>
                  No se encontraron proyectos
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                  Prueba cambiando los filtros o borrando el término de búsqueda.
                </p>
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                    setActiveTech('Todas');
                  }}
                >
                  Restablecer filtros
                </button>
              </div>
            )}
          </div>
        </section>

        <ArchitectureSpotlight onSelectProjectByName={handleSelectByName} />

        <TechStackSection />

        <ContactSection onShowToast={showToast} />
      </main>

      <Footer />

      {/* Deep-Dive Project Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {/* Toast notifications */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className="toast">
            <CheckCircle2 size={18} style={{ color: 'var(--accent-emerald)' }} />
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
