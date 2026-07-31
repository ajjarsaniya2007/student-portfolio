import React from 'react';
import { Code2, Shield, Network, Terminal, Cpu, Layout } from 'lucide-react';

const Skills = () => {
  const skillItems = [
    {
      name: 'Web Structure & Interface Styling',
      level: 95,
      icon: Layout,
      desc: 'Semantic web standards, modern layout systems, fluid typography, and responsive design systems.',
    },
    {
      name: 'Dynamic Client Scripting',
      level: 92,
      icon: Code2,
      desc: 'Asynchronous event flows, DOM manipulation, functional logic, and interactive user interface state.',
    },
    {
      name: 'Object-Oriented Software Development',
      level: 88,
      icon: Cpu,
      desc: 'Class hierarchies, memory management concepts, data structures, and modular software architecture.',
    },
    {
      name: 'Systems Programming & Memory Control',
      level: 85,
      icon: Terminal,
      desc: 'Low-level logic execution, pointer arithmetic, algorithmic efficiency, and memory structures.',
    },
    {
      name: 'Information Security Fundamentals',
      level: 86,
      icon: Shield,
      desc: 'Cybersecurity principles, vulnerability assessment, secure data streams, and application defense.',
    },
    {
      name: 'Computer Networks & Protocols',
      level: 84,
      icon: Network,
      desc: 'OSI & TCP/IP models, network routing, client-server communication, and packet analysis fundamentals.',
    },
  ];

  return (
    <section id="skills" className="section-container" style={{ paddingTop: '60px', paddingBottom: '100px' }}>
      <div className="section-tag">
        <Cpu size={14} />
        <span>Technical Foundation</span>
      </div>

      <h2 className="section-title">
        Core <span className="text-gradient-primary">Skills</span>
      </h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px',
        }}
      >
        {skillItems.map((skill, idx) => {
          const IconComponent = skill.icon;
          return (
            <div key={idx} className="glass-card" style={{ padding: '28px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '18px',
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '14px',
                    background: 'rgba(37, 99, 235, 0.08)',
                    border: '1px solid rgba(37, 99, 235, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-primary)',
                  }}
                >
                  <IconComponent size={20} />
                </div>
                <span
                  style={{
                    fontSize: '1.05rem',
                    fontWeight: '700',
                    color: 'var(--accent-primary)',
                    fontFamily: 'var(--font-heading)',
                  }}
                >
                  {skill.level}%
                </span>
              </div>

              <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: 'var(--text-main)' }}>{skill.name}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.6', marginBottom: '18px' }}>
                {skill.desc}
              </p>

              {/* Progress Bar */}
              <div
                style={{
                  width: '100%',
                  height: '6px',
                  borderRadius: '10px',
                  background: 'var(--border-subtle)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${skill.level}%`,
                    background: 'linear-gradient(90deg, #2563EB 0%, #7C3AED 50%, #06B6D4 100%)',
                    borderRadius: '10px',
                    transition: 'width 1s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
