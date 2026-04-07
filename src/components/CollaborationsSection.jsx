import React from 'react';
import { Users, Activity } from 'lucide-react';

const teams = [
  { id: 1, team: 'Hackathon Alpha', role: 'Frontend Lead', status: 'Active (2h ago)', pulseColor: 'var(--accent-blue-light)' },
  { id: 2, team: 'Open Source Community', role: 'Contributor', status: 'Idle', pulseColor: '#64748b' },
];

const CollaborationsSection = () => {
  return (
    <div className="flex-col gap-4 slide-up" style={{ animationDelay: '0.6s' }}>
      <h2 className="heading-2" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Active Collaborations</h2>
      <div className="flex-col gap-3">
        {teams.map(team => (
          <div key={team.id} className="card glass-panel" style={{ padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="flex items-center gap-3">
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.5rem', borderRadius: 'var(--radius-sm)' }}>
                <Users size={20} color="var(--accent-purple-light)" />
              </div>
              <div>
                <h4 className="font-bold">{team.team}</h4>
                <p className="text-sm text-muted">Role: {team.role}</p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-2 text-xs text-muted">
                <span className="pulse-dot" style={{ backgroundColor: team.pulseColor, boxShadow: `0 0 5px ${team.pulseColor}`, animation: team.status.includes('Active') ? 'pulse 2s infinite' : 'none' }}></span>
                {team.status}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CollaborationsSection;
