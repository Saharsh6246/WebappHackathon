import React from 'react';
import { useThemeContext } from '../context/ThemeContext';
import { TrendingUp, Hexagon, Code, Database, Globe } from 'lucide-react';

const Profile = () => {
  const { buildMode } = useThemeContext();

  const mockProjects = [
    { name: 'DevPulse Core', tech: ['React', 'Node'], energy: 'High' },
    { name: 'AI matching system', tech: ['Python', 'TensorFlow'], energy: 'Medium' },
    { name: 'Crypto Wallet', tech: ['Solidity', 'Web3'], energy: 'Low' }
  ];

  const displayProjects = buildMode ? mockProjects.filter(p => p.energy === 'High') : mockProjects;

  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>

      <div className="panel" style={{ padding: '2rem', marginBottom: '2rem', background: '#fff' }}>
        <div className="flex justify-between items-start flex-wrap gap-4">
          <div className="flex gap-6 items-center">
            <div className="avatar avatar-lg" style={{ width: '100px', height: '100px', fontSize: '2rem' }}>
              VA
            </div>
            <div>
              <h1 className="heading-1" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Vamsi</h1>
              <p className="text-muted text-lg">Full Stack Developer</p>
            </div>
          </div>
          <div className="badge" style={{ background: 'var(--accent-alt)', color: '#000', padding: '0.5rem 1rem', fontSize: '1rem', border: '2px solid #000' }}>
             Open to Collaborate
          </div>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>

        <div className="panel" style={{ padding: '2rem', background: 'var(--bg-tertiary)' }}>
          <h2 className="heading-2">Skill Profile</h2>
          <div className="flex-col gap-4 mt-8" style={{ marginTop: '2rem' }}>
            <div className="flex items-center gap-4">
              <Code size={32} />
              <div style={{ flex: 1 }}>
                <div className="flex justify-between"><strong>Frontend</strong><span>90%</span></div>
                <div style={{ background: '#fff', border: '2px solid #000', height: '16px', borderRadius: '8px', marginTop: '4px' }}>
                  <div style={{ background: 'var(--accent-brand)', width: '90%', height: '100%', borderRadius: '6px' }}></div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Database size={32} />
              <div style={{ flex: 1 }}>
                <div className="flex justify-between"><strong>Backend</strong><span>75%</span></div>
                <div style={{ background: '#fff', border: '2px solid #000', height: '16px', borderRadius: '8px', marginTop: '4px' }}>
                  <div style={{ background: 'var(--accent-brand)', width: '75%', height: '100%', borderRadius: '6px' }}></div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Globe size={32} />
              <div style={{ flex: 1 }}>
                <div className="flex justify-between"><strong>Web3</strong><span>40%</span></div>
                <div style={{ background: '#fff', border: '2px solid #000', height: '16px', borderRadius: '8px', marginTop: '4px' }}>
                  <div style={{ background: 'var(--accent-alt)', width: '40%', height: '100%', borderRadius: '6px' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-col gap-6">
          <div className="panel flex items-center justify-between" style={{ padding: '2rem', background: '#fff' }}>
            <div>
              <p className="text-muted">Projects</p>
              <h2 className="heading-1">14</h2>
            </div>
            <Hexagon size={40} />
          </div>
          <div className="panel flex items-center justify-between" style={{ padding: '2rem', background: '#fff' }}>
            <div>
              <p className="text-muted">Activity Score</p>
              <h2 className="heading-1">98%</h2>
            </div>
            <TrendingUp size={40} />
          </div>
        </div>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h2 className="heading-2" style={{ marginBottom: '1rem' }}>Active Projects</h2>
        <div style={{ display: 'flex', gap: '1.5rem', overflowX: 'auto', paddingBottom: '1rem' }}>
          {displayProjects.map((proj, idx) => (
            <div key={idx} className="panel" style={{ minWidth: '300px', flexShrink: 0, padding: '1.5rem', background: '#fff' }}>
              <div className="flex justify-between items-center mb-4" style={{ marginBottom: '1rem' }}>
                <h3 className="font-bold text-lg">{proj.name}</h3>
                <span className="badge" style={{ background: proj.energy === 'High' ? 'var(--accent-alt)' : '#eee' }}>
                  {proj.energy}
                </span>
              </div>
              <div className="flex gap-2">
                {proj.tech.map(t => <span key={t} className="badge bg-tertiary" style={{ border: '1px solid #000', background: '#fff' }}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
