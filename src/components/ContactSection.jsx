import React, { useState } from 'react';
import { Mail, MessageSquare, Copy, Check, Send, Sparkles } from 'lucide-react';
import { authorProfile } from '../data/projectsData';

function GithubIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function ContactSection({ onShowToast }) {
  const [copied, setCopied] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(authorProfile.social.email);
    setCopied(true);
    onShowToast('Correo copiado al portapapeles');
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSent(true);
    onShowToast('¡Mensaje enviado con éxito! Te responderé pronto.');
    setTimeout(() => {
      setFormSent(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section className="contact-section" id="contacto">
      <div className="content-wrapper">
        <div className="contact-card-banner">
          <div>
            <span className="section-label">¿Hablamos de un proyecto?</span>
            <h2 className="section-title" style={{ marginBottom: '1rem' }}>
              Construyamos la siguiente gran aplicación móvil.
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.7' }}>
              Disponible para proyectos de ingeniería de software móvil, desarrollo de apps nativas Android (Kotlin / Compose), Flutter y soluciones IoT con arquitecturas robustas.
            </p>

            <div className="contact-channels">
              <button 
                className="channel-link" 
                onClick={handleCopyEmail}
                style={{ textAlign: 'left', cursor: 'pointer' }}
              >
                <div className="channel-left">
                  <Mail size={20} style={{ color: 'var(--accent-primary)' }} />
                  <div>
                    <div>Correo Electrónico</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {authorProfile.social.email}
                    </div>
                  </div>
                </div>
                {copied ? <Check size={18} style={{ color: 'var(--accent-emerald)' }} /> : <Copy size={18} />}
              </button>

              <a 
                href={authorProfile.social.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="channel-link"
              >
                <div className="channel-left">
                  <GithubIcon size={20} />
                  <span>GitHub (@RutbelCarlosTC)</span>
                </div>
                <span>→</span>
              </a>

              <a 
                href={authorProfile.social.linkedin} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="channel-link"
              >
                <div className="channel-left">
                  <LinkedinIcon size={20} color="#0284c7" />
                  <span>LinkedIn (carlos-ttito-campos)</span>
                </div>
                <span>→</span>
              </a>

              <a 
                href={authorProfile.social.whatsapp} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="channel-link"
              >
                <div className="channel-left">
                  <MessageSquare size={20} style={{ color: '#10b981' }} />
                  <span>WhatsApp Directo (+51 925 295 756)</span>
                </div>
                <span>→</span>
              </a>
            </div>
          </div>

          {/* Quick Contact Form */}
          <div style={{ background: 'var(--bg-secondary)', padding: '2rem', borderRadius: '20px', border: '1px solid var(--border-subtle)' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={18} style={{ color: 'var(--accent-primary)' }} />
              Enviar mensaje directo
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              Déjame tus datos y conversemos sobre tu idea o requerimiento.
            </p>

            {formSent ? (
              <div style={{ padding: '2rem 1rem', textAlign: 'center' }}>
                <Check size={40} style={{ color: 'var(--accent-emerald)', margin: '0 auto 1rem' }} />
                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>¡Mensaje recibido!</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Gracias por contactar. Te responderé en breve a tu correo.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Tu nombre completo"
                    className="search-input"
                    style={{ paddingLeft: '1rem' }}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <input
                    type="email"
                    required
                    placeholder="Tu correo electrónico"
                    className="search-input"
                    style={{ paddingLeft: '1rem' }}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div>
                  <textarea
                    required
                    rows={4}
                    placeholder="¿En qué proyecto o idea te puedo ayudar?"
                    className="search-input"
                    style={{ paddingLeft: '1rem', borderRadius: '14px', resize: 'vertical' }}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                  <Send size={16} />
                  <span>Enviar Mensaje</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
