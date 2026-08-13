import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div
      style={{
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '24px',
      }}
    >
      <h1
        style={{
          fontSize: 'clamp(4rem, 10vw, 8rem)',
          fontWeight: '800',
          color: 'var(--accent-primary)',
          lineHeight: '1',
          marginBottom: '16px',
        }}
      >
        404
      </h1>
      <h2 style={{ fontSize: '1.8rem', marginBottom: '12px', color: 'var(--text-main)' }}>
        Page Not Found
      </h2>
      <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '32px', maxWidth: '480px' }}>
        The page you are looking for does not exist or has been moved.
      </p>
      <Link to="/" className="btn-primary">
        <Home size={18} />
        Return to Home
      </Link>
    </div>
  );
};

export default NotFound;
