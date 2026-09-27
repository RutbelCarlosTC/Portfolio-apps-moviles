import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, CheckCircle2, Layers, Cpu, Sparkles, ExternalLink } from 'lucide-react';

function GooglePlayIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
      <path fill="#4285F4" d="M47.7 27.6C44.7 32.7 43 38.8 43 45.8v420.4c0 7 1.7 13.1 4.7 18.2l235.1-228.4L47.7 27.6z"/>
      <path fill="#FBBC04" d="M380.3 355.8L282.8 256l97.5-99.8 44.5 25.7c17.5 10.1 27.2 24.2 27.2 41.7 0 17.5-9.7 31.6-27.2 41.7l-44.5 30.5z"/>
      <path fill="#EA4335" d="M282.8 256L47.7 484.4c9.3 5.4 20.9 6.2 33.3-.9l299.3-172.7-97.5-54.8z"/>
      <path fill="#34A853" d="M282.8 256l97.5-54.8L81 28.5c-12.4-7.2-24-6.3-33.3-.9L282.8 256z"/>
    </svg>
  );
}

export default function ProjectModal({ project, onClose }) {
  const images = project.images && project.images.length > 0 ? project.images : [project.icon || "/img/market_1.png"];
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  // Close on Escape key and navigate with arrow keys
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setActiveImgIndex((prev) => (prev + 1) % images.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveImgIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [images, onClose]);

  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        {/* Sticky Header */}
        <div className="modal-header-bar">
          <div className="modal-header-title">
            <span className="badge badge-indigo">{project.categoryLabel || project.category}</span>
            <span className="badge badge-sky">{project.platform}</span>
            {project.playStore && (
              <span className="badge badge-emerald" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <GooglePlayIcon size={13} />
                <span>Disponible en Google Play</span>
              </span>
            )}
          </div>

          <button className="btn-icon" onClick={onClose} aria-label="Cerrar modal">
            <X size={20} />
          </button>
        </div>

        {/* Modal Main Content */}
        <div className="modal-content-grid">
          {/* Column 1: Interactive Phone Gallery */}
          <div className="modal-gallery-column">
            <div className="modal-phone-viewport">
              <div className="phone-notch">
                <div className="phone-speaker"></div>
              </div>

              {images.length > 1 && (
                <>
                  <button 
                    className="gallery-nav-btn gallery-nav-prev" 
                    onClick={handlePrev} 
                    aria-label="Imagen anterior"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button 
                    className="gallery-nav-btn gallery-nav-next" 
                    onClick={handleNext} 
                    aria-label="Siguiente imagen"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}

              <div className="modal-phone-screen">
                <img 
                  src={images[activeImgIndex]} 
                  alt={`${project.name} captura ${activeImgIndex + 1}`} 
                />
              </div>
            </div>

            {/* Thumbnail selector */}
            {images.length > 1 && (
              <div className="modal-thumbnails">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    className={`modal-thumbnail-btn ${activeImgIndex === idx ? 'active' : ''}`}
                    onClick={() => setActiveImgIndex(idx)}
                    aria-label={`Ver captura ${idx + 1}`}
                  >
                    <img src={img} alt={`Miniatura ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
            <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Captura {activeImgIndex + 1} de {images.length} (usa las flechas ← →)
            </p>
          </div>

          {/* Column 2: Deep Details */}
          <div className="modal-details-column">
            <div>
              <h2 className="modal-proj-title">{project.name}</h2>
              <p className="modal-proj-tagline">{project.tagline}</p>
              <p className="modal-proj-desc">{project.fullDesc}</p>

              {/* Call to action for Play Store */}
              {project.playStore && (
                <div style={{ marginTop: '1.25rem', marginBottom: '0.5rem' }}>
                  <a
                    href={project.playStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{
                      background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
                      boxShadow: '0 4px 14px rgba(5, 150, 105, 0.4)',
                      padding: '0.75rem 1.5rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.65rem'
                    }}
                  >
                    <GooglePlayIcon size={20} />
                    <span>Ver y Descargar en Google Play</span>
                    <ExternalLink size={16} />
                  </a>
                </div>
              )}
            </div>

            {/* Architecture Card */}
            <div className="modal-section-card">
              <h4 className="modal-section-heading">
                <Layers size={16} />
                <span>Patrón de Arquitectura &amp; Flujo de Datos</span>
              </h4>
              <div className="arch-box">
                <span className="arch-name-badge">{project.arch}</span>
                <p className="arch-explanation">{project.archDesc}</p>
              </div>
            </div>

            {/* Technologies */}
            <div className="modal-section-card">
              <h4 className="modal-section-heading">
                <Cpu size={16} />
                <span>Tecnologías &amp; Herramientas Clave</span>
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {project.techList.map((t, idx) => (
                  <span key={idx} className="tech-pill" style={{ background: 'var(--bg-card)' }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Features list */}
            <div className="modal-section-card">
              <h4 className="modal-section-heading">
                <Sparkles size={16} />
                <span>Funcionalidades Principales</span>
              </h4>
              <ul className="feature-list">
                {project.features.map((feat, idx) => (
                  <li key={idx} className="feature-item">
                    <CheckCircle2 size={16} className="feature-bullet" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
