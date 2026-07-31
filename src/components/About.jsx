import React from 'react';
import { User, GraduationCap } from 'lucide-react';

const About = () => {
  const education = [
    {
      institution: 'CHAROTAR UNIVERSITY OF SCIENCE AND TECHNOLOGY (CHARUSAT)',
      degree: 'Bachelor of Technology - Computer Engineering',
      period: '2022 - Present',
      location: 'Changa, Gujarat, India',
      highlights: [
        'Specializing in Data Structures, Algorithms, Software Engineering, and Modern Web Systems',
        'Active member of technical innovation circles and cyber security research interest groups',
        'Consistently building real-world digital applications with focus on usability and security',
      ],
    },
  ];

  return (
    <section id="about" className="section-container">
      <div className="section-tag">
        <User size={14} />
        <span>About Me</span>
      </div>

      <h2 className="section-title">
        About <span className="text-gradient-accent">Me</span>
      </h2>

      {/* Background Story */}
      <div className="glass-card" style={{ padding: '36px', marginBottom: '40px' }}>
        <h3 style={{ fontSize: '1.4rem', marginBottom: '16px', color: 'var(--text-main)' }}>Background</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: '1.8', marginBottom: '16px' }}>
          I am Aryan Jarsaniya, a Computer Engineering Student at CHAROTAR UNIVERSITY OF SCIENCE AND TECHNOLOGY (CHARUSAT), living in Changa, Gujarat, India.
        </p>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: '1.8' }}>
          I enjoy designing modern, user-friendly digital experiences, exploring cybersecurity practices, and continuously expanding my engineering skills.
        </p>
      </div>

      {/* Education Timeline */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <GraduationCap size={24} color="var(--accent-primary)" />
          <h3 style={{ fontSize: '1.5rem', color: 'var(--text-main)' }}>Education Timeline</h3>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {education.map((edu, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '30px' }}>
              <span
                style={{
                  fontSize: '0.8rem',
                  fontWeight: '700',
                  color: 'var(--accent-primary)',
                  background: 'rgba(37, 99, 235, 0.08)',
                  padding: '4px 12px',
                  borderRadius: '9999px',
                  border: '1px solid rgba(37, 99, 235, 0.2)',
                  display: 'inline-block',
                  marginBottom: '12px',
                }}
              >
                {edu.period}
              </span>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '6px', color: 'var(--text-main)' }}>{edu.degree}</h4>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.95rem', fontWeight: '500', marginBottom: '16px' }}>
                {edu.institution} • {edu.location}
              </div>
              <ul style={{ paddingLeft: '20px', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                {edu.highlights.map((h, hIdx) => (
                  <li key={hIdx} style={{ marginBottom: '6px' }}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
