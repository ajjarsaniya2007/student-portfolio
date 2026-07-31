import React, { useState, useEffect } from 'react';
import { FolderGit2, Star, GitFork, ExternalLink, RefreshCw, Search, Filter, Calendar, Code, AlertCircle } from 'lucide-react';

const Projects = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [sortBy, setSortBy] = useState('updated');

  const githubUsername = 'ajjarsaniya2007';

  const fetchRepositories = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=100`
      );
      if (!response.ok) {
        throw new Error(`Failed to load repositories (HTTP ${response.status})`);
      }
      const data = await response.json();
      setRepos(data);
    } catch (err) {
      console.error('GitHub API Error:', err);
      setError(err.message || 'Unable to connect to GitHub service.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRepositories();
  }, []);

  // Extract unique languages for filter options
  const languages = ['All', ...new Set(repos.map((r) => r.language).filter(Boolean))];

  // Filter & Sort Logic
  const filteredRepos = repos
    .filter((repo) => {
      const matchesSearch =
        repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (repo.description && repo.description.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesLang = selectedLanguage === 'All' || repo.language === selectedLanguage;
      return matchesSearch && matchesLang;
    })
    .sort((a, b) => {
      if (sortBy === 'stars') return b.stargazers_count - a.stargazers_count;
      if (sortBy === 'forks') return b.forks_count - a.forks_count;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return new Date(b.updated_at) - new Date(a.updated_at);
    });

  return (
    <section id="projects" className="section-container" style={{ paddingTop: '120px', minHeight: '85vh' }}>
      <div className="section-tag">
        <FolderGit2 size={14} />
        <span>Featured Projects</span>
      </div>

      <h2 className="section-title">
        Live GitHub Open Source <br />
        <span className="text-gradient-primary">Repositories & Artifacts</span>
      </h2>
      <p className="section-desc">
        Dynamic repositories synchronized live from @{githubUsername}'s official profile.
      </p>

      {/* Controls Bar: Search & Sync */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '40px',
          background: 'var(--bg-card)',
          padding: '16px 24px',
          borderRadius: '18px',
          border: '1px solid var(--border-subtle)',
          boxShadow: 'var(--shadow-soft)',
        }}
      >
        {/* Search Input */}
        <div
          style={{
            position: 'relative',
            flex: '1 1 250px',
          }}
        >
          <Search
            size={18}
            style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)',
            }}
          />
          <input
            type="text"
            placeholder="Search repositories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 14px 10px 42px',
              borderRadius: '9999px',
              background: 'var(--bg-main)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-main)',
              fontSize: '0.9rem',
              outline: 'none',
            }}
          />
        </div>

        {/* Sync button */}
        <button
          onClick={fetchRepositories}
          style={{
            padding: '10px 16px',
            borderRadius: '9999px',
            background: 'rgba(37, 99, 235, 0.08)',
            border: '1px solid rgba(37, 99, 235, 0.2)',
            color: 'var(--accent-primary)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.85rem',
            fontWeight: '600',
          }}
          title="Reload from GitHub API"
        >
          <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
          <span>Sync</span>
        </button>
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
          }}
        >
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="glass-card"
              style={{
                padding: '30px',
                height: '240px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                opacity: 0.6,
              }}
            >
              <div>
                <div style={{ width: '40%', height: '20px', background: 'var(--border-subtle)', borderRadius: '6px', marginBottom: '16px' }} />
                <div style={{ width: '100%', height: '14px', background: 'var(--border-subtle)', borderRadius: '4px', marginBottom: '8px' }} />
                <div style={{ width: '70%', height: '14px', background: 'var(--border-subtle)', borderRadius: '4px' }} />
              </div>
              <div style={{ width: '30%', height: '14px', background: 'var(--border-subtle)', borderRadius: '4px' }} />
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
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
          <h3 style={{ fontSize: '1.4rem', marginBottom: '10px', color: 'var(--text-main)' }}>Synchronization Issue</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>{error}</p>
          <button onClick={fetchRepositories} className="btn-primary">
            <RefreshCw size={18} />
            Retry Connection
          </button>
        </div>
      )}

      {/* Repositories Cards */}
      {!loading && !error && (
        <>
          {filteredRepos.length === 0 ? (
            <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                No repositories match your filter query. Try clearing search filters.
              </p>
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '24px',
              }}
            >
              {filteredRepos.map((repo) => (
                <div
                  key={repo.id}
                  className="glass-card"
                  style={{
                    padding: '30px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    {/* Top Meta */}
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

                    {/* Title & Description */}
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
                      {repo.description || 'Modern software repository engineered with standard security and performance guidelines.'}
                    </p>
                  </div>

                  {/* Bottom Metrics Bar */}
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
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default Projects;
