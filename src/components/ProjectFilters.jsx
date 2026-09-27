import React from 'react';
import { Search, X, Filter, RotateCcw } from 'lucide-react';

function GooglePlayIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '6px' }}>
      <path fill="#4285F4" d="M47.7 27.6C44.7 32.7 43 38.8 43 45.8v420.4c0 7 1.7 13.1 4.7 18.2l235.1-228.4L47.7 27.6z"/>
      <path fill="#FBBC04" d="M380.3 355.8L282.8 256l97.5-99.8 44.5 25.7c17.5 10.1 27.2 24.2 27.2 41.7 0 17.5-9.7 31.6-27.2 41.7l-44.5 30.5z"/>
      <path fill="#EA4335" d="M282.8 256L47.7 484.4c9.3 5.4 20.9 6.2 33.3-.9l299.3-172.7-97.5-54.8z"/>
      <path fill="#34A853" d="M282.8 256l97.5-54.8L81 28.5c-12.4-7.2-24-6.3-33.3-.9L282.8 256z"/>
    </svg>
  );
}

export default function ProjectFilters({
  searchQuery,
  setSearchQuery,
  activeCategory,
  setActiveCategory,
  activeTech,
  setActiveTech,
  totalResults,
  totalProjects
}) {
  const categories = [
    { id: 'all', label: 'Todos los Proyectos' },
    { id: 'playstore', label: 'En Google Play', isPlayStore: true },
    { id: 'Completo', label: 'Proyectos Grupales' },
    { id: 'Individual', label: 'Proyectos Individuales' }
  ];

  const technologies = [
    'Todas',
    'Google Play',
    'Kotlin',
    'Flutter',
    'React Native',
    'Java',
    'Firebase',
    'Supabase',
    'MQTT'
  ];

  const hasActiveFilters = searchQuery !== '' || activeCategory !== 'all' || activeTech !== 'Todas';

  const resetFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
    setActiveTech('Todas');
  };

  return (
    <section className="filters-section" id="proyectos">
      <div className="content-wrapper">
        <div className="filters-panel">
          <div className="filters-top-row">
            {/* Search Input */}
            <div className="search-box">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                className="search-input"
                placeholder="Buscar por nombre, tecnología, play store..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button 
                  className="search-clear" 
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpiar búsqueda"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Category Segmented Control */}
            <div className="category-tabs">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={`category-tab ${activeCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                  style={cat.isPlayStore && activeCategory === cat.id ? { color: '#10B981', borderColor: 'rgba(16, 185, 129, 0.4)' } : {}}
                >
                  {cat.isPlayStore && <GooglePlayIcon size={14} />}
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tech Pill Filters */}
          <div className="filters-bottom-row">
            <span className="filter-label">
              <Filter size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
              Tecnología &amp; Estado:
            </span>
            {technologies.map((tech) => (
              <button
                key={tech}
                className={`tech-filter-btn ${activeTech === tech ? 'active' : ''}`}
                onClick={() => setActiveTech(tech)}
                style={tech === 'Google Play' ? { display: 'inline-flex', alignItems: 'center' } : {}}
              >
                {tech === 'Google Play' && <GooglePlayIcon size={12} />}
                <span>{tech}</span>
              </button>
            ))}

            {hasActiveFilters && (
              <button 
                className="btn btn-ghost" 
                onClick={resetFilters}
                style={{ fontSize: '0.8rem', padding: '0.35rem 0.75rem', marginLeft: 'auto' }}
              >
                <RotateCcw size={14} />
                <span>Restablecer</span>
              </button>
            )}
          </div>
        </div>

        <div className="results-meta">
          <span>
            Mostrando <strong>{totalResults}</strong> de {totalProjects} proyectos
          </span>
          {hasActiveFilters && (
            <span style={{ color: 'var(--accent-primary)', fontSize: '0.8rem' }}>
              Filtros activos
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
