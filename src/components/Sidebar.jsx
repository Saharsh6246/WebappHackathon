import React from 'react';
import { NavLink } from 'react-router-dom';
import { UserCircle, FolderKanban, Users, Sparkles, Activity } from 'lucide-react';
import LogoImage from '../assets/Logo.png';

const Sidebar = ({ onNavigate }) => {
  const handleClick = () => { if (onNavigate) onNavigate(); };
  return (
    <div className="sidebar slide-up">
      <div className="flex items-center gap-3" style={{ marginBottom: '2.5rem' }}>
        <img src={LogoImage} alt="Product Logo" style={{ height: '56px', objectFit: 'contain' }} className="logo-img" />
        <h1 className="font-bold" style={{ fontSize: '1.5rem', letterSpacing: '-0.5px', display: 'none' }}>
          Dev<span className="text-gradient">Pulse</span>
        </h1>
      </div>

      <nav className="flex-col" style={{ flex: 1 }}>
        <div className="text-sm font-bold text-muted" style={{ marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Menu</div>

        <NavLink to="/dashboard" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
          <Activity size={20} />
          <span>Activity Stream</span>
        </NavLink>
        <NavLink to="/profile" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
          <UserCircle size={20} />
          <span>Profile</span>
        </NavLink>
        <NavLink to="/projects" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
          <FolderKanban size={20} />
          <span>Projects</span>
        </NavLink>
        <NavLink to="/collaborations" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
          <Users size={20} />
          <span>Collaborations</span>
        </NavLink>
        <NavLink to="/collaborate" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
          <Sparkles size={20} />
          <span>Synergy Radar</span>
        </NavLink>
      </nav>

      <div className="panel" style={{ padding: '1.25rem', marginTop: 'auto', background: '#fff' }}>
        <div className="flex items-center gap-3" style={{ marginBottom: '1rem' }}>
          <div className="avatar avatar-md">VA</div>
          <div>
            <div className="font-bold">Vamsi</div>
            <div className="text-sm text-muted">Full Stack Dev</div>
          </div>
        </div>
        <div className="flex gap-2" style={{ flexWrap: 'wrap', marginBottom: '1rem' }}>
          <span className="badge" style={{ border: '1px solid #000' }}>React</span>
          <span className="badge " style={{ border: '1px solid #000' }}>Node.js</span>
          <span className="badge" style={{ background: 'var(--accent-alt)', border: '1px solid #000' }}>UI/UX</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="pulse-dot" style={{ background: 'var(--accent-brand)' }}></div>
          <span style={{ color: 'var(--accent-brand)', fontWeight: 'bold' }}>Open to collaborate</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
