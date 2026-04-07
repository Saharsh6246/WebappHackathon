import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Code, Zap, ChevronRight } from 'lucide-react';
import LogoImage from '../assets/Logo.png';

const Landing = () => {
  const navigate = useNavigate();

  const handleEnter = () => navigate('/dashboard');

  return (
    <div className="landing-container fade-in" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <nav className="flex justify-between items-center" style={{ padding: '1.5rem 2rem', flexWrap: 'wrap' }}>
        <div className="flex items-center gap-3">
          <img src={LogoImage} alt="Logo" style={{ height: '56px', objectFit: 'contain' }} className="logo-img" />
          <h1 className="font-bold" style={{ fontSize: '1.5rem', display: 'none' }}>
            Dev<span className="text-gradient">Pulse</span>
          </h1>
        </div>
      </nav>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '2rem 1rem' }}>
        <div className="panel" style={{ width: '100%', maxWidth: '800px', margin: '0 auto', padding: '3rem 2rem', background: '#fff', textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <div className="avatar avatar-lg" style={{ background: 'var(--bg-tertiary)', border: '2px solid #000' }}>
              <Zap size={32} color="#000" />
            </div>
          </div>

          <h1 className="heading-1 slide-up">
            Dev<span className="text-gradient">Pulse</span>
          </h1>
          <h2 className="heading-2 slide-up" style={{ color: 'var(--text-secondary)', fontWeight: 600, marginTop: '1rem', animationDelay: '0.1s' }}>
            Feel the Pulse of Innovation
          </h2>

          <p className="text-muted slide-up" style={{ fontSize: '1.125rem', animationDelay: '0.2s', maxWidth: '600px', margin: '2rem auto' }}>
            A next-generation collaboration platform for visionary developers. Discover peers, build teams, and ignite your next big idea.
          </p>

          <button className="btn btn-primary slide-up" onClick={handleEnter} style={{ animationDelay: '0.3s', fontSize: '1.25rem', padding: '1rem 2.5rem', marginTop: '1rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            Enter DevPulse <ChevronRight size={24} />
          </button>
        </div>

        <div className="feature-grid slide-up" style={{ animationDelay: '0.5s', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', width: '100%', maxWidth: '1000px', marginTop: '4rem' }}>
          <div className="panel text-left" style={{ background: '#fff', padding: '2rem' }}>
            <Users color="var(--accent-brand)" size={32} style={{ marginBottom: '1rem' }} />
            <h3 className="font-bold" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Discover Developers</h3>
            <p className="text-muted text-sm">Find the perfect co-founders and team members based on skills, interests, and availability.</p>
          </div>
          <div className="panel text-left" style={{ background: '#fff', padding: '2rem' }}>
            <Code color="var(--accent-alt)" size={32} style={{ marginBottom: '1rem' }} />
            <h3 className="font-bold" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Collaborate on Projects</h3>
            <p className="text-muted text-sm">Join active projects effortlessly or launch your own and recruit top talent immediately.</p>
          </div>
          <div className="panel text-left" style={{ background: '#fff', padding: '2rem' }}>
            <Zap color="var(--accent-brand)" size={32} style={{ marginBottom: '1rem' }} />
            <h3 className="font-bold" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Find Opportunities</h3>
            <p className="text-muted text-sm">Get AI-driven matches and real-time alerts for hackathons, open source contributions, and more.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
