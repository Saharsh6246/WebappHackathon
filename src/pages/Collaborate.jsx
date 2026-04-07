import React from 'react';
import { useThemeContext } from '../context/ThemeContext';
import { Sparkles, UserPlus, FileText } from 'lucide-react';

const Collaborate = () => {
  const { buildMode } = useThemeContext();

  const developers = [
    { id: 1, name: 'Ajith', avatar: 'AJ', match: 94, tags: ['React', 'Node'], reason: 'You both frequently use React and have active PRs in Node.js repos.', status: 'Open to Collaborate' },
    { id: 2, name: 'Sarvan', avatar: 'SR', match: 82, tags: ['Python', 'AI'], reason: 'Shared interest in AI matching systems based on your recent searches.', status: 'Busy' },
    { id: 3, name: 'Sivananda', avatar: 'SI', match: 91, tags: ['Figma', 'React'], reason: 'Needs a developer for his UI designs, perfectly fits your Front-end stack.', status: 'Open to Collaborate' },
    { id: 4, name: 'Aryan', avatar: 'AR', match: 65, tags: ['DevOps', 'AWS'], reason: 'Looking for a backend partner, you have some minor overlap in database skills.', status: 'Idle' },
  ];

  const suggestions = buildMode ? developers.filter(d => d.match > 70) : developers;

  return (
    <div style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
      <div className="flex justify-between items-center" style={{ marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h1 className="heading-1" style={{ fontSize: '2rem' }}>AI Developer Matches</h1>
        {buildMode && <span className="badge badge-active"><Sparkles size={14} style={{ marginRight: '4px' }}/> Curated High-Match Only (&gt;70%)</span>}
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
        {suggestions.map(dev => (
          <div key={dev.id} className="panel flex-col" style={{ 
              background: dev.match > 90 ? '#fff' : 'var(--bg-tertiary)',
              padding: '1.5rem'
            }}>

            <div className="flex items-center gap-4" style={{ marginBottom: '1rem' }}>
              <div className="avatar avatar-lg" style={{ background: 'var(--bg-primary)' }}>
                {dev.avatar}
              </div>
              <div style={{ flex: 1 }}>
                <h3 className="heading-2 font-bold mb-0" style={{ fontSize: '1.2rem' }}>{dev.name}</h3>
                <div className="text-xs text-muted mt-1">{dev.status}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="font-bold" style={{ fontSize: '1.75rem', color: '#fd4401' }}>{dev.match}%</div>
                <div className="text-xs text-muted font-bold" style={{ color: '#000' }}>Match</div>
              </div>
            </div>

            <div className="flex gap-2" style={{ marginBottom: '1.5rem', flexWrap: 'wrap' }}>
              {dev.tags.map(tag => <span key={tag} className="badge bg-tertiary" style={{ background: '#fff', border: '1px solid #000' }}>{tag}</span>)}
            </div>

            <div style={{ background: '#fff', border: '2px solid #000', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', flex: 1 }}>
              <div className="text-xs font-bold text-muted flex gap-2 items-center" style={{ marginBottom: '0.5rem', color: '#000' }}>
                <Sparkles size={14} color="var(--accent-brand)" /> Why this match?
              </div>
              <p className="text-sm">{dev.reason}</p>
            </div>

            <div className="flex gap-3">
              <button className="btn btn-primary" style={{ flex: 1, padding: '0.5rem' }}>
                <UserPlus size={16} /> Invite
              </button>
              <button className="btn btn-secondary" style={{ flex: 1, padding: '0.5rem' }}>
                <FileText size={16} /> Profile
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default Collaborate;
