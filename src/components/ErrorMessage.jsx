import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div
      className="glass-card"
      style={{
        padding: '40px',
        textAlign: 'center',
        maxWidth: '550px',
        margin: '0 auto',
        borderColor: '#EF4444',
      }}
    >
      <AlertCircle size={48} color="#EF4444" style={{ marginBottom: '16px' }} />
      <h3 style={{ fontSize: '1.4rem', marginBottom: '10px', color: 'var(--text-main)' }}>
        Synchronization Issue
      </h3>
      <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn-primary">
          <RefreshCw size={18} />
          Retry Connection
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
