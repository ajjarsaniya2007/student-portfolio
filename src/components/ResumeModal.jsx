import React from 'react';
import { X, Download, GraduationCap, CheckCircle2 } from 'lucide-react';

const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const downloadCV = () => {
    const cvText = `
====================================================
ARYAN JARSANIYA - CURRICULUM VITAE
Computer Engineering Student | Frontend Developer | Cyber Security Enthusiast
Location: Changa, Gujarat, India
GitHub: https://github.com/ajjarsaniya2007
====================================================

ACADEMIC QUALIFICATIONS:
• CHAROTAR UNIVERSITY OF SCIENCE AND TECHNOLOGY (CHARUSAT)
  Bachelor of Technology - Computer Engineering (2022 - Present)

CORE COMPETENCIES & EXPERTISE:
• Visual Design Systems & Fluid Responsive Interfaces
• Client-Side Architecture & State Management
• Network Security Auditing & Secure Web Systems
• Algorithmic Problem Solving & Data Optimization

PROFESSIONAL EXPERIENCE & PROJECTS:
• Independent Frontend Developer (2023 - Present)
  Designed responsive web portals and UI experiences.
• Cyber Security Research Focus (2024 - Present)
  Vulnerability assessments and web application security auditing.

====================================================
    `;

    const blob = new Blob([cvText.trim()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Aryan_Jarsaniya_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        background: 'rgba(0, 0, 0, 0.4)',
        backdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
      onClick={onClose}
    >
      <div
        className="glass-card"
        style={{
          width: '100%',
          maxWidth: '620px',
          padding: '36px',
          position: 'relative',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-main)',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
          <div
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontWeight: '800',
              fontSize: '1.3rem',
            }}
          >
            AJ
          </div>
          <div>
            <h3 style={{ fontSize: '1.4rem', color: 'var(--text-main)' }}>Aryan Jarsaniya</h3>
            <p style={{ color: 'var(--accent-primary)', fontSize: '0.9rem', fontWeight: '600' }}>
              Curriculum Vitae Overview
            </p>
          </div>
        </div>

        {/* Content Highlights */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '28px' }}>
          <div
            style={{
              background: 'var(--bg-secondary)',
              padding: '18px',
              borderRadius: '14px',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
              Academic Institution
            </div>
            <div style={{ fontWeight: '600', color: 'var(--text-main)', fontSize: '1rem' }}>
              CHAROTAR UNIVERSITY OF SCIENCE AND TECHNOLOGY (CHARUSAT)
            </div>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              Bachelor of Technology - Computer Engineering (2022 - Present)
            </div>
          </div>

          <div
            style={{
              background: 'var(--bg-secondary)',
              padding: '18px',
              borderRadius: '14px',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
              Specialization Summary
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {['Frontend Development', 'Cyber Security Auditing', 'Modern UI Design', 'Algorithmic Optimization'].map(
                (tag, i) => (
                  <span
                    key={i}
                    style={{
                      fontSize: '0.8rem',
                      padding: '4px 12px',
                      borderRadius: '9999px',
                      background: 'rgba(37, 99, 235, 0.08)',
                      border: '1px solid rgba(37, 99, 235, 0.2)',
                      color: 'var(--accent-primary)',
                      fontWeight: '600',
                    }}
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={downloadCV} className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
            <Download size={18} />
            Download Resume
          </button>
          <button onClick={onClose} className="btn-secondary">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;
