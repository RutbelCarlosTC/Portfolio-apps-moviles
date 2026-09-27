import React from 'react';
import { Layers, ShieldCheck, Database, GitBranch, ArrowRight } from 'lucide-react';
import { architecturePillars } from '../data/techStackData';

export default function ArchitectureSpotlight({ onSelectProjectByName }) {
  const getIcon = (id) => {
    switch (id) {
      case 'clean-mvvm':
        return <ShieldCheck size={24} />;
      case 'clean-3-layers':
        return <GitBranch size={24} />;
      case 'offline-iot':
        return <Database size={24} />;
      default:
        return <Layers size={24} />;
    }
  };

  return (
    <section className="arch-pillars-section" id="arquitectura">
      <div className="content-wrapper">
        <div className="section-header">
          <span className="section-label">Ingeniería &amp; Patrones</span>
          <h2 className="section-title">Pilares de Arquitectura Móvil</h2>
          <p className="section-subtitle">
            Estructuración de software robusto, escalable y altamente desacoplado. Cada aplicación sigue principios de separación de responsabilidades para garantizar mantenibilidad a largo plazo.
          </p>
        </div>

        <div className="pillars-grid">
          {architecturePillars.map((pillar) => (
            <div key={pillar.id} className="pillar-card">
              <div className="pillar-top">
                <div className="pillar-icon-box">
                  {getIcon(pillar.id)}
                </div>
                <span className="badge badge-indigo">{pillar.badge}</span>
              </div>

              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-summary">{pillar.summary}</p>

              <div className="pillar-layers-list">
                {pillar.layers.map((layer, idx) => (
                  <div key={idx} className="layer-item">
                    <div className="layer-name">{layer.name}</div>
                    <div className="layer-desc">{layer.desc}</div>
                  </div>
                ))}
              </div>

              <div className="pillar-footer">
                <span>Implementado en:</span>
                <div className="pillar-used-in">
                  {pillar.usedIn.map((projName, i) => (
                    <button
                      key={i}
                      className="tech-pill"
                      style={{ cursor: 'pointer', background: 'var(--bg-card)' }}
                      onClick={() => onSelectProjectByName && onSelectProjectByName(projName)}
                      title={`Ver proyecto ${projName}`}
                    >
                      {projName} →
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
