import React from 'react';
import { Loader2 } from 'lucide-react';

const Spinner = () => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px',
      }}
    >
      <Loader2
        size={36}
        color="var(--accent-primary)"
        style={{ animation: 'spin 1s linear infinite' }}
      />
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Spinner;
