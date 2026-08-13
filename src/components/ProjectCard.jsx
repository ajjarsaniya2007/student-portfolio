import React from 'react';
import { ExternalLink, Star, GitFork, Calendar } from 'lucide-react';

const ProjectCard = ({ repo }) => {
  return (
    <div
      className="glass-card"
      style={{
        padding: '30px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '16px',
          }}
        >
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: '700',
              padding: '4px 10px',
              borderRadius: '9999px',
              background: 'rgba(37, 99, 235, 0.08)',
              color: 'var(--accent-primary)',
              border: '1px solid rgba(37, 99, 235, 0.2)',
              textTransform: 'uppercase',
            }}
          >
            {repo.visibility || 'Public'}
          </span>
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: 'var(--text-muted)',
              transition: 'color 0.3s ease',
            }}
            aria-label="Open Repository"
          >
            <ExternalLink size={18} />
          </a>
        </div>

        <h3 style={{ fontSize: '1.25rem', marginBottom: '10px', wordBreak: 'break-word' }}>
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--text-main)', textDecoration: 'none' }}
          >
            {repo.name}
          </a>
        </h3>
        <p
          style={{
            color: 'var(--text-muted)',
            fontSize: '0.92rem',
            lineHeight: '1.6',
            marginBottom: '24px',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {repo.description || 'Software repository engineered with security and performance guidelines.'}
        </p>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '16px',
          borderTop: '1px solid var(--border-subtle)',
          fontSize: '0.82rem',
          color: 'var(--text-muted)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {repo.language && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent-primary)',
                }}
              />
              <span>{repo.language}</span>
            </div>
          )}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Star size={14} color="#F59E0B" />
            <span>{repo.stargazers_count}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <GitFork size={14} />
            <span>{repo.forks_count}</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Calendar size={13} />
          <span>{new Date(repo.updated_at).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</span>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
