import React, { useState, useEffect } from 'react';
import { FolderGit2, RefreshCw, Search, ShieldAlert } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import Spinner from '../components/Spinner';

const GITHUB_USERNAME = 'ajjarsaniya2007';

const fallbackProjects = [
  {
    id: 101,
    name: 'student-portfolio',
    html_url: 'https://github.com/ajjarsaniya2007/student-portfolio',
    description: 'Modern, elegant personal portfolio website built with React, Light/Dark theme, responsive fluid architecture, and glassmorphism UI.',
    language: 'JavaScript',
    stargazers_count: 5,
    forks_count: 2,
    updated_at: new Date().toISOString(),
    visibility: 'public',
  },
  {
    id: 102,
    name: 'cyber-security-labs',
    html_url: 'https://github.com/ajjarsaniya2007',
    description: 'Collection of network vulnerability analysis scripts, protocol inspection tools, and information security fundamentals.',
    language: 'Python',
    stargazers_count: 4,
    forks_count: 1,
    updated_at: new Date().toISOString(),
    visibility: 'public',
  },
  {
    id: 103,
    name: 'web-development-projects',
    html_url: 'https://github.com/ajjarsaniya2007',
    description: 'Frontend web architecture experiments, layout design systems, and client-side UI interactive components.',
    language: 'HTML',
    stargazers_count: 3,
    forks_count: 0,
    updated_at: new Date().toISOString(),
    visibility: 'public',
  },
  {
    id: 104,
    name: 'computer-networks-tools',
    html_url: 'https://github.com/ajjarsaniya2007',
    description: 'Packet analysis utilities, client-server socket communication tools, and TCP/IP protocol simulations.',
    language: 'C',
    stargazers_count: 2,
    forks_count: 1,
    updated_at: new Date().toISOString(),
    visibility: 'public',
  },
];

const Projects = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const loadRepositories = async () => {
    setLoading(true);
    setUsingFallback(false);
    try {
      const response = await fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`
      );
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        setRepos(data);
      } else {
        setRepos(fallbackProjects);
        setUsingFallback(true);
      }
    } catch (err) {
      console.warn('Live GitHub fetch unavailable, displaying showcase repositories:', err);
      setRepos(fallbackProjects);
      setUsingFallback(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRepositories();
  }, []);

  const filteredRepos = repos.filter((repo) => {
    return (
      repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (repo.description && repo.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );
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
        Repositories synchronized live from @ajjarsaniya2007's official profile.
      </p>

      {/* Notice pill if offline/rate-limited fallback is displayed */}
      {usingFallback && !loading && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: 'rgba(37, 99, 235, 0.06)',
            border: '1px solid rgba(37, 99, 235, 0.2)',
            padding: '10px 18px',
            borderRadius: '12px',
            color: 'var(--text-muted)',
            fontSize: '0.86rem',
            marginBottom: '24px',
          }}
        >
          <ShieldAlert size={16} color="var(--accent-primary)" />
          <span>Showing curated repository showcase while connecting to live GitHub API.</span>
        </div>
      )}

      {/* Search & Sync Bar */}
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
        <div style={{ position: 'relative', flex: '1 1 250px' }}>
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

        <button
          onClick={loadRepositories}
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

      {loading && <Spinner />}

      {!loading && (
        <>
          {filteredRepos.length === 0 ? (
            <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                No repositories match your search.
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
                <ProjectCard key={repo.id} repo={repo} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default Projects;
