import React, { useState, useEffect } from 'react';
import { ArrowRight, Layers, ShieldCheck, Zap, Radio } from 'lucide-react';
import { authorProfile } from '../data/projectsData';

export default function Hero({ onExploreClick }) {
  const showcaseImages = [
    { src: "/img/market_3.png", title: "UNSA Market", subtitle: "Expo & React Native" },
    { src: "/img/conocet_3.png", title: "ConoceT", subtitle: "Flutter & Material 3" },
    { src: "/img/panic_1.jpg", title: "Panic Shield 2.0", subtitle: "BLE & Jetpack Compose" },
    { src: "/img/drive_1.jpeg", title: "Drive Safe IoT", subtitle: "MQTT & Clean 3-Tier" },
    { src: "/img/sumaq_1.jpeg", title: "SumaqTec POS", subtitle: "Offline-First & Room" },
    { src: "/img/unsa_1.png", title: "UNSA Credit", subtitle: "Material 3 & Firestore" }
  ];

  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % showcaseImages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [showcaseImages.length]);

  return (
    <section className="hero-section">
      <div className="ambient-glow ambient-glow-1"></div>
      <div className="ambient-glow ambient-glow-2"></div>

      <div className="content-wrapper">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-badge-row">
              <span className="badge badge-indigo">
                <span className="status-dot"></span>
                UNSA · Ingeniería de Sistemas
              </span>
              <span className="badge badge-emerald">
                Sistemas Móviles &amp; IoT
              </span>
            </div>

            <h1 className="hero-title">
              Aplicaciones móviles <br />
              <span className="gradient-text">diseñadas para resolver</span> <br />
              problemas reales.
            </h1>

            <p className="hero-desc">
              Desarrollador enfocado en arquitecturas limpias, rendimiento nativo a 60fps y experiencias centradas en el usuario. Especializado en Android (Kotlin/Compose), Flutter, protocolos IoT en tiempo real y soluciones Offline-First.
            </p>

            <div className="hero-cta-group">
              <button className="btn btn-primary" onClick={onExploreClick}>
                <span>Explorar Proyectos</span>
                <ArrowRight size={17} />
              </button>
              <a href="#arquitectura" className="btn btn-secondary">
                <Layers size={17} />
                <span>Patrones de Arquitectura</span>
              </a>
            </div>

            <div className="hero-stats-grid">
              {authorProfile.stats.map((stat, i) => (
                <div key={i} className="stat-card">
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                  <span className="stat-highlight">{stat.highlight}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-phone-showcase">
            {/* Floating feature pills */}
            <div className="floating-pill floating-pill-left">
              <div className="pill-icon" style={{ background: 'linear-gradient(135deg, #10B981, #059669)' }}>
                <ShieldCheck size={20} />
              </div>
              <div className="pill-text">
                <h4>Clean Architecture</h4>
                <p>MVVM · BLoC · Single Source of Truth</p>
              </div>
            </div>

            <div className="floating-pill floating-pill-right">
              <div className="pill-icon" style={{ background: 'linear-gradient(135deg, #6366F1, #4F46E5)' }}>
                <Radio size={20} />
              </div>
              <div className="pill-text">
                <h4>Telemetría IoT</h4>
                <p>MQTT HiveMQ · Bluetooth BLE</p>
              </div>
            </div>

            {/* Simulated smartphone device */}
            <div className="phone-device">
              <div className="phone-screen">
                <div className="phone-notch">
                  <div className="phone-speaker"></div>
                </div>
                <img 
                  src={showcaseImages[currentIdx].src} 
                  alt={showcaseImages[currentIdx].title} 
                  className="phone-content animate-fade-in"
                  key={currentIdx}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
