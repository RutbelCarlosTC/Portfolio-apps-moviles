import React from 'react';
import { ArrowUp, Heart, Smartphone } from 'lucide-react';
import { authorProfile } from '../data/projectsData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="content-wrapper">
        <div className="footer-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div className="brand-icon-wrapper" style={{ width: '32px', height: '32px' }}>
              <Smartphone size={16} />
            </div>
            <div>
              <strong style={{ color: 'var(--text-primary)' }}>Carlos T.</strong> · {authorProfile.institution}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span>Desarrollado con React &amp; Vite</span>
            <span>·</span>
            <span>Arequipa, Perú</span>
          </div>

          <div>
            <button 
              className="btn btn-secondary" 
              onClick={scrollToTop}
              style={{ fontSize: '0.8rem', padding: '0.4rem 0.85rem' }}
              aria-label="Volver arriba"
            >
              <span>Subir</span>
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
