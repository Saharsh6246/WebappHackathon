import React, { useState } from 'react';
import { Bell, Search, Zap } from 'lucide-react';
import { useThemeContext } from '../context/ThemeContext';

const Topbar = () => {
  const [showNotifications, setShowNotifications] = useState(false);
  const { buildMode, setBuildMode } = useThemeContext();

  const notifications = [
    { id: 1, text: "Sai Kiran requested to join your 'DevPulse' project.", time: "5m ago", unread: true },
    { id: 2, text: "Your project 'DevPulse' is trending!", time: "1h ago", unread: false },
    { id: 3, text: "Rahul sent you a matching request.", time: "2h ago", unread: false }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {showNotifications && (
        <>
          <button
            type="button"
            className="notifications-backdrop"
            aria-label="Close notifications"
            onClick={() => setShowNotifications(false)}
          />
          <div className="panel slide-up notifications-panel" role="dialog" aria-label="Notifications">
            <h3 className="font-bold" style={{ marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '2px solid #000' }}>
              Notifications
            </h3>
            <div className="flex-col gap-3">
              {notifications.map(notif => (
                <div
                  key={notif.id}
                  className="flex gap-3 items-start"
                  style={{
                    padding: '0.5rem',
                    borderRadius: 'var(--radius-sm)',
                    background: notif.unread ? 'var(--bg-primary)' : 'transparent',
                    cursor: 'pointer',
                    border: notif.unread ? '1px solid #000' : 'none'
                  }}
                >
                  <div className="pulse-dot" style={{ marginTop: '0.5rem', opacity: notif.unread ? 1 : 0, background: 'var(--accent-brand)' }}></div>
                  <div>
                    <p className="text-sm font-medium">{notif.text}</p>
                    <span className="text-xs text-muted">{notif.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
      {buildMode && (
        <div className="build-mode-banner">
          <Zap size={16} /> ⚡ You are in Build Mode — Focused collaboration enabled
        </div>
      )}
      <div className="topbar fade-in" style={{ animationDelay: '0.2s', zIndex: 40, transition: 'background 0.3s ease' }}>
        <div className="topbar-search flex items-center gap-4" style={{ background: '#fff', padding: '0.5rem 1rem', borderRadius: '50px', border: '2px solid #000' }}>
          <Search size={18} className="text-muted" />
          <input 
            type="text" 
            placeholder="Search developers, projects..." 
            style={{ background: 'transparent', border: 'none', color: '#000', outline: 'none', width: '100%' }}
          />
        </div>

        <div className="flex items-center gap-4">
          <button 
            className="btn btn-primary" 
            style={{ background: buildMode ? '#fff' : 'var(--accent-brand)', color: buildMode ? '#000' : '#fff', padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', border: '2px solid #000' }} 
            onClick={() => setBuildMode(!buildMode)}
          >
            <Zap size={16} />
            {buildMode ? 'Exit Build Mode' : 'Enter Build Mode'}
          </button>

          <div>
            <button
              className="btn btn-secondary" 
              style={{ padding: '0.5rem', borderRadius: '50%', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <Bell size={20} />
              <span style={{ position: 'absolute', top: 0, right: 0, width: '12px', height: '12px', background: 'var(--accent-brand)', borderRadius: '50%', border: '2px solid #fff' }}></span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
