import React from 'react';
import { Palette, ShieldCheck, Zap, Monitor, Smartphone, Gauge, Sparkles } from 'lucide-react';

const Services = () => {
  const servicesList = [
    {
      icon: Palette,
      title: 'Web Design',
      desc: 'Crafting bespoke digital interfaces with modern light themes, glassmorphism, dynamic typography, and engaging visual storytelling.',
    },
    {
      icon: Smartphone,
      title: 'Responsive Websites',
      desc: 'Building fluid web layouts that adjust seamlessly across mobile phones, tablets, high-resolution desktops, and 4K ultra-wide screens.',
    },
    {
      icon: Monitor,
      title: 'Modern UI Design',
      desc: 'Architecting component design tokens, accessible user navigation patterns, smooth micro-interactions, and clear visual hierarchies.',
    },
    {
      icon: Zap,
      title: 'Interactive Experiences',
      desc: 'Developing immersive interactive canvas effects, 3D tilt micro-animations, text reveals, and custom fluid cursor feedback.',
    },
    {
      icon: Gauge,
      title: 'Performance Optimization',
      desc: 'Maximizing site velocity, minimizing paint reflows, fine-tuning asset loading streams, and targeting top-tier Lighthouse scores.',
    },
    {
      icon: Sparkles,
      title: 'Creative Solutions',
      desc: 'Engineering tailored digital tools, custom web experiences, and innovative interactive solutions designed to solve real-world problems.',
    },
  ];

  return (
    <section id="services" className="section-container">
      <div className="section-tag">
        <Zap size={14} />
        <span>Service Offerings</span>
      </div>

      <h2 className="section-title">
        High-Impact Digital Solutions <br />
        <span className="text-gradient-accent">Engineered For Excellence</span>
      </h2>
      <p className="section-desc">
        Comprehensive design and development solutions tailored for startups, recruiters, and forward-thinking enterprises.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px',
        }}
      >
        {servicesList.map((service, idx) => {
          const IconComp = service.icon;
          return (
            <div
              key={idx}
              className="glass-card"
              style={{
                padding: '36px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '14px',
                    background: 'rgba(37, 99, 235, 0.08)',
                    border: '1px solid rgba(37, 99, 235, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-primary)',
                    marginBottom: '24px',
                  }}
                >
                  <IconComp size={24} />
                </div>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '12px', color: 'var(--text-main)' }}>{service.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.7' }}>{service.desc}</p>
              </div>

              <div
                style={{
                  marginTop: '24px',
                  paddingTop: '16px',
                  borderTop: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: 'var(--accent-primary)',
                  fontSize: '0.88rem',
                  fontWeight: '600',
                }}
              >
                <span>Learn More</span>
                <span>→</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Services;
