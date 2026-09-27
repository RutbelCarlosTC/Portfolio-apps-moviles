import React from 'react';
import { Smartphone, Moon, Sun, Send } from 'lucide-react';

export default function Navbar({ theme, toggleTheme, onOpenContact }) {
  return (
    <header className="navbar">
      <div className="content-wrapper">
        <div className="navbar-inner">
          <a href="#" className="brand">
            <div className="brand-icon-wrapper">
              <Smartphone size={22} strokeWidth={2.2} />
            </div>
            <div className="brand-text">
              <h2>Carlos T.</h2>
              <span>Ingeniería de Sistemas · Móviles</span>
            </div>
          </a>

          <nav>
            <ul className="nav-links">
              <li><a href="#proyectos" className="nav-link">Proyectos</a></li>
              <li><a href="#arquitectura" className="nav-link">Arquitectura</a></li>
              <li><a href="#habilidades" className="nav-link">Stack Tecnológico</a></li>
              <li><a href="#contacto" className="nav-link">Contacto</a></li>
            </ul>
          </nav>

          <div className="nav-actions">
            <button 
              className="btn-icon" 
              onClick={toggleTheme} 
              aria-label="Cambiar tema de color"
              title={theme === 'dark' ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            >
              {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            <button className="btn btn-primary" onClick={onOpenContact}>
              <Send size={15} />
              <span>Contactar</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
