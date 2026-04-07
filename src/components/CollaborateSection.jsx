import React from 'react';
import { UserPlus, Sparkles } from 'lucide-react';

const matches = [
  { id: 1, name: 'Samantha Lee', title: 'ML Engineer', skills: ['Python', 'AI', 'TensorFlow'], match: 92, avatar: 'SL' },
  { id: 2, name: 'David Chen', title: 'UI/UX Designer', skills: ['Figma', 'UI/UX', 'CSS'], match: 87, avatar: 'DC' },
  { id: 3, name: 'Maria Garcia', title: 'Frontend Developer', skills: ['React', 'Next.js', 'Tailwind'], match: 78, avatar: 'MG' }
];

const CollaborateSection = () => {
  return (
    <div className="flex-col gap-4">
      {matches.map((user, index) => (
        <div key={user.id} className="card glass-panel slide-up" style={{ animationDelay: `${index * 0.2 + 0.5}s`, padding: '1.25rem' }}>
          <div className="flex justify-between items-start" style={{ marginBottom: '1rem' }}>
            <div className="flex gap-3 items-center">
              <div className="avatar avatar-md" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-glass)' }}>
                {user.avatar}
              </div>
              <div>
                <h4 className="font-bold">{user.name}</h4>
                <p className="text-sm text-muted">{user.title}</p>
              </div>
            </div>
            
            <div className="badge" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', background: 'rgba(56, 189, 248, 0.1)', color: 'var(--accent-blue-light)', border: '1px solid rgba(56, 189, 248, 0.3)' }}>
              <Sparkles size={12} /> {user.match}% Match
            </div>
          </div>
          
          <div className="flex gap-2" style={{ flexWrap: 'wrap', marginBottom: '1.25rem' }}>
            {user.skills.map(skill => (
              <span key={skill} className="badge" style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)', border: '1px solid var(--border-glass)' }}>
                {skill}
              </span>
            ))}
          </div>
          
          <button className="btn btn-primary" style={{ width: '100%', padding: '0.5rem', fontSize: '0.875rem' }}>
            <UserPlus size={16} /> Connect
          </button>
        </div>
      ))}
    </div>
  );
};

export default CollaborateSection;
