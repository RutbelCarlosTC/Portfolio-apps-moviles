import React from 'react';
import { ArrowUpRight, Cpu, Layers } from 'lucide-react';

function GooglePlayIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
      <path fill="#4285F4" d="M47.7 27.6C44.7 32.7 43 38.8 43 45.8v420.4c0 7 1.7 13.1 4.7 18.2l235.1-228.4L47.7 27.6z"/>
      <path fill="#FBBC04" d="M380.3 355.8L282.8 256l97.5-99.8 44.5 25.7c17.5 10.1 27.2 24.2 27.2 41.7 0 17.5-9.7 31.6-27.2 41.7l-44.5 30.5z"/>
      <path fill="#EA4335" d="M282.8 256L47.7 484.4c9.3 5.4 20.9 6.2 33.3-.9l299.3-172.7-97.5-54.8z"/>
      <path fill="#34A853" d="M282.8 256l97.5-54.8L81 28.5c-12.4-7.2-24-6.3-33.3-.9L282.8 256z"/>
    </svg>
  );
}

export default function ProjectCard({ project, onSelect }) {
  const getBadgeClass = (category) => {
    return category === 'Completo' ? 'badge-indigo' : 'badge-emerald';
  };

  return (
    <article className="project-card animate-fade-in" onClick={() => onSelect(project)}>
      <div className="card-header-visual">
        <div 
          className="card-bg-gradient" 
          style={{ background: project.heroGrad || 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(79, 70, 229, 0.4))' }}
        ></div>

        <div className="card-badge-top-left">
          <span className={`badge ${getBadgeClass(project.category)}`}>
            {project.categoryLabel || project.category}
          </span>
        </div>

        <div className="card-badge-top-right">
          <span className="badge badge-sky" style={{ background: 'rgba(0,0,0,0.5)', color: '#fff', border: 'none' }}>
            {project.platform}
          </span>
        </div>

        {/* Scaled Phone Mockup Container */}
        <div className="card-phone-mockup">
          <img 
            src={project.images && project.images.length > 0 ? project.images[0] : (project.icon || "/img/market_1.png")} 
            alt={`Captura de pantalla de ${project.name}`} 
            loading="lazy" 
          />
        </div>
      </div>

      <div className="card-body">
        <div className="card-title-row">
          <h3 className="card-title">{project.name}</h3>
          {project.playStore && (
            <a
              href={project.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="badge"
              style={{
                background: 'rgba(16, 185, 129, 0.1)',
                color: 'var(--text-primary)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                textDecoration: 'none',
                gap: '0.4rem',
                cursor: 'pointer',
                fontSize: '0.7rem'
              }}
              onClick={(e) => e.stopPropagation()}
              title="Ver en Google Play Store"
            >
              <GooglePlayIcon size={13} />
              <span>Play Store</span>
            </a>
          )}
        </div>

        <p className="card-tagline">{project.tagline}</p>
        <p className="card-desc">{project.shortDesc}</p>

        <div className="card-arch-pill">
          <Layers size={13} style={{ color: 'var(--accent-primary)' }} />
          <span>{project.arch}</span>
        </div>

        <div className="card-footer">
          <div className="card-tech-tags">
            {project.techList.slice(0, 3).map((t, idx) => (
              <span key={idx} className="tech-pill">{t}</span>
            ))}
            {project.techList.length > 3 && (
              <span className="tech-pill">+{project.techList.length - 3}</span>
            )}
          </div>

          <button className="card-action-btn" aria-label={`Ver detalles de ${project.name}`}>
            <span>Ver detalle</span>
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
