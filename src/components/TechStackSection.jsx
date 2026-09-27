import React from 'react';
import { 
  Smartphone, Layout, Layers, Cpu, Palette, 
  ShieldCheck, GitBranch, Workflow, Database, Zap, 
  Radio, Wifi, Compass, Camera, Server, Flame, HardDrive, Globe 
} from 'lucide-react';
import { techStackData } from '../data/techStackData';

export default function TechStackSection() {
  const iconMap = {
    Smartphone: <Smartphone size={17} />,
    Layout: <Layout size={17} />,
    Layers: <Layers size={17} />,
    Cpu: <Cpu size={17} />,
    Palette: <Palette size={17} />,
    ShieldCheck: <ShieldCheck size={17} />,
    GitBranch: <GitBranch size={17} />,
    Workflow: <Workflow size={17} />,
    Database: <Database size={17} />,
    Zap: <Zap size={17} />,
    Radio: <Radio size={17} />,
    Wifi: <Wifi size={17} />,
    Compass: <Compass size={17} />,
    Camera: <Camera size={17} />,
    Server: <Server size={17} />,
    Flame: <Flame size={17} />,
    HardDrive: <HardDrive size={17} />,
    Globe: <Globe size={17} />
  };

  return (
    <section className="tech-matrix-section" id="habilidades">
      <div className="content-wrapper">
        <div className="section-header">
          <span className="section-label">Competencias Técnicas</span>
          <h2 className="section-title">Ecosistema &amp; Herramientas</h2>
          <p className="section-subtitle">
            Conjunto de tecnologías aplicadas en entornos de desarrollo móvil nativo, multiplataforma, protocolos de hardware y servicios cloud.
          </p>
        </div>

        <div className="matrix-grid">
          {techStackData.map((group, idx) => (
            <div key={idx} className="matrix-group-card">
              <h3 className="matrix-group-title">{group.category}</h3>
              <p className="matrix-group-desc">{group.description}</p>

              <div className="matrix-items-list">
                {group.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="matrix-item-row">
                    <div className="matrix-item-left">
                      <span style={{ color: 'var(--accent-primary)', display: 'flex' }}>
                        {iconMap[item.icon] || <Cpu size={17} />}
                      </span>
                      <div>
                        <div className="matrix-item-name">{item.name}</div>
                        <div className="matrix-item-type">{item.type}</div>
                      </div>
                    </div>
                    <span className="matrix-level-badge">{item.level}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
