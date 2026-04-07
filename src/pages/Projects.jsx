import React from 'react';
import { useThemeContext } from '../context/ThemeContext';
import { Users, Code, Zap } from 'lucide-react';

const Projects = () => {
  const { buildMode } = useThemeContext();

  const allProjects = [
    { id: 1, name: 'Quantum UI Library', stack: ['React', 'TypeScript'], team: 4, energy: 'High', seeking: true, desc: 'A futuristic component library using bleeding edge CSS features.' },
    { id: 2, name: 'Eco-Tracker App', stack: ['Flutter', 'Firebase'], team: 2, energy: 'Medium', seeking: false, desc: 'Mobile app to track daily carbon footprint and suggest improvements.' },
    { id: 3, name: 'DevPulse API', stack: ['Node', 'GraphQL'], team: 6, energy: 'High', seeking: true, desc: 'Core backend powering the collaboration platform. Lots of DB work.' },
    { id: 4, name: 'Legacy CRM Migrator', stack: ['Python', 'SQL'], team: 1, energy: 'Low', seeking: false, desc: 'Script suite for porting old company records to modern systems.' },
    { id: 5, name: 'Neuro-Network Visualizer', stack: ['Three.js', 'WebGL'], team: 3, energy: 'High', seeking: true, desc: '3D web application to visualize neural weights dynamically.' }
  ];

  const visibleProjects = buildMode ? allProjects.filter(p => p.energy === 'High' && p.seeking) : allProjects;

  return (
    <div style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
      <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
        <h1 className="heading-1" style={{ fontSize: '2rem' }}>Discover Projects</h1>
        {buildMode && <span className="badge badge-active"><Zap size={14} style={{ marginRight: '4px' }}/> Showing only High Energy & Hiring</span>}
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '2rem' }}>
        {visibleProjects.map(p => (
          <div key={p.id} className="card glass-panel" style={{ 
            transition: 'all 0.3s ease', 
            cursor: 'pointer',
            background: p.energy === 'High' ? '#fff' : 'var(--bg-tertiary)'
          }}>
            <div className="flex justify-between items-start" style={{ marginBottom: '1rem' }}>
              <h2 className="heading-2 font-bold mb-0">{p.name}</h2>
              {p.energy === 'High' && <div className="pulse-dot" style={{ background: 'var(--accent-purple)' }}></div>}
            </div>

            <p className="text-muted text-sm" style={{ marginBottom: '1.5rem', minHeight: '40px' }}>{p.desc}</p>

            <div className="flex justify-between items-center" style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem', marginTop: '1rem' }}>
              <div className="flex gap-2">
                {p.stack.map(tech => <span key={tech} className="badge">{tech}</span>)}
              </div>
              <div className="flex items-center gap-1 text-muted text-sm">
                <Users size={16} /> <span>{p.team}</span>
              </div>
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <button className={`btn w-full ${p.energy === 'High' ? 'btn-primary' : 'btn-secondary'}`} style={{ width: '100%', justifyContent: 'center' }}>
                Join Instantly
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
