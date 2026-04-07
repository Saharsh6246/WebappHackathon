import React from 'react';
import { useThemeContext } from '../context/ThemeContext';
import { Activity } from 'lucide-react';

const Collaborations = () => {
  const { buildMode } = useThemeContext();

  const teams = [
    { id: 1, name: 'Project Alpha', role: 'Frontend Lead', status: 'Active now', momentum: 95, lastActive: 'Just now' },
    { id: 2, name: 'Web3 DAO', role: 'Smart Contract Auditor', status: 'Idle', momentum: 45, lastActive: '2 hrs ago' },
    { id: 3, name: 'Hackathon Squad', role: 'UI/UX Designer', status: 'Active now', momentum: 88, lastActive: '5 mins ago' },
    { id: 4, name: 'Open Source Map', role: 'Contributor', status: 'Offline', momentum: 20, lastActive: '1 day ago' },
  ];

  const visibleTeams = buildMode ? teams.filter(t => t.momentum > 70) : teams;

  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 className="heading-1" style={{ fontSize: '2rem', marginBottom: '2rem' }}>My Collaborations</h1>
      <div className="flex-col" style={{ gap: '2rem', paddingBottom: '4rem' }}>
        {visibleTeams.map(t => (
          <div key={t.id} className="panel" style={{ 
            cursor: 'pointer', 
            transition: 'all 0.2s ease', 
            background: '#fff',
            padding: '2rem',
            margin: '1.5rem 0'
          }}>

            <div className="flex justify-between items-start" style={{ marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <h2 className="heading-1" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{t.name}</h2>
                <div className="text-md font-bold" style={{ color: '#666' }}>Role: <span style={{ color: '#000' }}>{t.role}</span></div>
              </div>
              <div className="badge" style={{ 
                background: t.status === 'Active now' ? '#fd4401' : '#f0f0f0', 
                color: t.status === 'Active now' ? '#fff' : '#000',
                padding: '0.5rem 1rem',
                border: '2px solid #000'
              }}>
                {t.status}
              </div>
            </div>

            <div style={{ marginTop: '2rem', background: 'var(--bg-tertiary)', padding: '1.5rem', borderRadius: '1rem', border: '2px solid #000' }}>
              <div className="flex justify-between text-sm font-bold" style={{ marginBottom: '0.75rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                   <Activity size={18} color="#fd4401" /> Team Momentum
                </span>
                <span style={{ fontSize: '1.25rem', color: '#fd4401' }}>{t.momentum}%</span>
              </div>
              <div style={{ width: '100%', height: '12px', background: '#fff', border: '2px solid #000', borderRadius: '6px', overflow: 'hidden' }}>
                <div style={{ 
                  width: `${t.momentum}%`, 
                  height: '100%', 
                  background: '#fd4401',
                  transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)'
                }} />
              </div>
            </div>

            <div className="flex justify-between items-center" style={{ marginTop: '1.5rem' }}>
               <div className="text-xs font-bold text-muted">STABILITY: 🟢 HIGH</div>
               <div className="text-sm font-bold text-muted">Last active: {t.lastActive}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Collaborations;
