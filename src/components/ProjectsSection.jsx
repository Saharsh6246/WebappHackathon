import React from 'react';
import { FolderKanban, Users, Code2 } from 'lucide-react';

const projects = [
  { id: 1, name: 'DevPulse Core', stack: ['React', 'Node.js', 'PostgreSQL'], teamSize: 4, status: 'In Progress' },
  { id: 2, name: 'AI Resume Parser', stack: ['Python', 'FastAPI', 'TensorFlow'], teamSize: 2, status: 'Planning' },
];

const ProjectsSection = () => {
  return (
    <div className="flex-col gap-4 slide-up" style={{ animationDelay: '0.4s' }}>
      <h2 className="heading-2" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Your Projects</h2>
      <div className="grid grid-cols-2 gap-4">
        {projects.map(proj => (
          <div key={proj.id} className="card glass-panel" style={{ padding: '1.25rem' }}>
            <div className="flex justify-between items-start" style={{ marginBottom: '1rem' }}>
              <div className="flex items-center gap-2">
                <FolderKanban color="var(--accent-blue-light)" size={20} />
                <h4 className="font-bold">{proj.name}</h4>
              </div>
              <span className="badge badge-blue text-xs">{proj.status}</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted" style={{ marginBottom: '1rem' }}>
              <div className="flex items-center gap-1"><Users size={14} /> {proj.teamSize} members</div>
            </div>
            <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
              {proj.stack.map(tech => (
                <span key={tech} className="badge" style={{ background: 'transparent', border: '1px solid var(--border-glass)', color: 'var(--text-secondary)' }}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button className="btn btn-glass" style={{ width: '100%', marginTop: '0.5rem', color: 'var(--text-primary)' }}>
        <Code2 size={16} /> Create New Project
      </button>
    </div>
  );
};

export default ProjectsSection;
