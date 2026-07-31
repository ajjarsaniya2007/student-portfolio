import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Sparkles, MapPin, Code2 } from 'lucide-react';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const roles = [
    'Frontend Developer',
    'Cyber Security Enthusiast',
    'Computer Engineering Student',
    'Modern UI/UX Designer',
  ];

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];

      setTypedText(
        isDeleting ? fullText.substring(0, typedText.length - 1) : fullText.substring(0, typedText.length + 1)
      );

      setTypingSpeed(isDeleting ? 60 : 120);

      if (!isDeleting && typedText === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        setTypingSpeed(300);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, loopNum, typingSpeed]);

  return (
    <section
      id="home"
      style={{
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: '120px',
        paddingBottom: '60px',
        position: 'relative',
        overflow: 'hidden',
        background: 'radial-gradient(circle at 10% 20%, rgba(37, 99, 235, 0.04) 0%, transparent 60%), radial-gradient(circle at 90% 80%, rgba(124, 58, 237, 0.04) 0%, transparent 60%)',
      }}
    >
      <div className="section-container" style={{ zIndex: 1, width: '100%' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '60px',
            alignItems: 'center',
          }}
        >
          {/* Main Hero Text */}
          <div>
            <div className="section-tag">
              <Sparkles size={14} />
              <span>Available For Opportunities</span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.8rem, 6vw, 4.8rem)',
                lineHeight: '1.08',
                fontWeight: '800',
                marginBottom: '20px',
              }}
            >
              Hello, <br />
              I'm <span className="text-gradient-accent">Aryan Jarsaniya</span>.
            </h1>

            <div
              style={{
                fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)',
                fontFamily: 'var(--font-heading)',
                fontWeight: '600',
                color: 'var(--text-main)',
                marginBottom: '24px',
                minHeight: '40px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <span style={{ color: 'var(--accent-primary)' }}>&gt;</span>
              <span>{typedText}</span>
              <span
                style={{
                  display: 'inline-block',
                  width: '3px',
                  height: '1.2em',
                  backgroundColor: 'var(--accent-primary)',
                  marginLeft: '2px',
                  animation: 'pulse 1s infinite',
                }}
              />
            </div>

            <p
              style={{
                fontSize: '1.15rem',
                color: 'var(--text-muted)',
                lineHeight: '1.7',
                marginBottom: '40px',
                maxWidth: '560px',
              }}
            >
              Computer Engineering Student at CHAROTAR UNIVERSITY OF SCIENCE AND TECHNOLOGY (CHARUSAT) based in Changa, Gujarat, India. Crafting clean, scalable, and secure digital experiences.
            </p>

            {/* CTAs */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '16px',
                alignItems: 'center',
                marginBottom: '40px',
              }}
            >
              <Link to="/projects" className="btn-primary">
                View Projects
              </Link>
              <Link to="/contact" className="btn-secondary">
                Contact Me
              </Link>
            </div>

            {/* Social Links & Location */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={{ display: 'flex', gap: '10px' }}>
                <a
                  href="https://github.com/ajjarsaniya2007"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    background: 'var(--bg-main)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-main)',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
                  }}
                  aria-label="GitHub Profile"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    background: 'var(--bg-main)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-main)',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
                  }}
                  aria-label="LinkedIn Profile"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </a>
              </div>

              <div style={{ height: '24px', width: '1px', background: 'var(--border-subtle)' }} />

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: 'var(--text-muted)',
                  fontSize: '0.9rem',
                }}
              >
                <MapPin size={16} color="var(--accent-primary)" />
                <span>Changa, Gujarat, India</span>
              </div>
            </div>
          </div>

          {/* Premium Vector Illustration Card */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <div
              className="glass-card"
              style={{
                width: '100%',
                maxWidth: '440px',
                padding: '40px',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
                position: 'relative',
              }}
            >
              {/* Illustration Header */}
              <div style={{ textAlign: 'center' }}>
                <svg width="120" height="120" viewBox="0 0 100 100" fill="none" style={{ margin: '0 auto' }}>
                  <circle cx="50" cy="50" r="45" fill="url(#grad1)" opacity="0.15" />
                  <path d="M30 65L50 35L70 65" stroke="url(#grad2)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="50" cy="35" r="5" fill="#2563EB" />
                  <circle cx="30" cy="65" r="5" fill="#7C3AED" />
                  <circle cx="70" cy="65" r="5" fill="#06B6D4" />
                  <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#2563EB" />
                      <stop offset="100%" stopColor="#7C3AED" />
                    </linearGradient>
                    <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#2563EB" />
                      <stop offset="50%" stopColor="#7C3AED" />
                      <stop offset="100%" stopColor="#06B6D4" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <div style={{ textAlign: 'center' }}>
                <h3 style={{ fontSize: '1.4rem', color: 'var(--text-main)', marginBottom: '4px' }}>
                  Aryan Jarsaniya
                </h3>
                <p style={{ color: 'var(--accent-primary)', fontSize: '0.92rem', fontWeight: '600' }}>
                  CHARUSAT University Scholar
                </p>
              </div>

              <div
                style={{
                  background: 'var(--bg-secondary)',
                  padding: '16px 20px',
                  borderRadius: '14px',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Location</div>
                  <div style={{ fontSize: '0.92rem', fontWeight: '600', color: 'var(--text-main)' }}>
                    Changa, India
                  </div>
                </div>
                <div
                  style={{
                    padding: '6px 12px',
                    borderRadius: '9999px',
                    background: 'rgba(16, 185, 129, 0.1)',
                    color: '#10B981',
                    fontSize: '0.75rem',
                    fontWeight: '700',
                  }}
                >
                  Active Student
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
