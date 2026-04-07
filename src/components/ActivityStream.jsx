import React, { useState, useEffect } from 'react';
import { Rocket, Users, Lightbulb, Flame, Zap } from 'lucide-react';
import { useThemeContext } from '../context/ThemeContext';

const normalActivities = [
  { id: 1, type: 'launch', icon: <Rocket size={20} color="#fff" />, user: 'Saharsh', text: 'launched AI Resume Analyzer', time: '2 mins ago', color: 'var(--accent-brand)' },
  { id: 2, type: 'join', icon: <Users size={20} color="#000" />, user: 'Aareef', text: 'joined a team looking for ML developers', time: '15 mins ago', color: 'var(--accent-alt)' },
  { id: 3, type: 'skill', icon: <Lightbulb size={20} color="#000" />, user: 'Sunil', text: 'added React to skills', time: '1 hour ago', color: '#fff' },
  { id: 4, type: 'trend', icon: <Flame size={20} color="#fff" />, user: 'Team Alpha', text: 'is trending (12 members joined)', time: '3 hours ago', color: 'var(--accent-brand)' },
];

const buildModeActivities = [
  { id: 11, type: 'critical', icon: <Zap size={20} color="#fff" />, user: 'Critical Opportunity', text: 'Need 2 Frontend Devs for Web3 DAO immediately!', time: 'Just now', color: 'var(--accent-brand)' },
  { id: 12, type: 'recruit', icon: <Users size={20} color="#000" />, user: 'Instant Recruitment', text: 'Team Beta is looking to grab an ML Architect.', time: '2 mins ago', color: 'var(--accent-alt)' },
  { id: 13, type: 'active', icon: <Flame size={20} color="#fff" />, user: 'Most Active Team', text: 'Project Quantum hit 98% momentum!', time: '5 mins ago', color: 'var(--accent-brand)' },
];

const ActivityStream = () => {
  const [activities, setActivities] = useState([]);
  const { buildMode } = useThemeContext();

  const dataToLoad = buildMode ? buildModeActivities : normalActivities;

  useEffect(() => {
    setActivities([]);
    dataToLoad.forEach((activity, index) => {
      setTimeout(() => {
        setActivities(prev => [...prev, activity]);
      }, index * 300);
    });
  }, [buildMode]);

  return (
    <div className="flex-col gap-4">
      {activities.map((activity) => (
        <div 
          key={activity.id} 
          className="panel activity-card slide-up"
          style={{ 
            display: 'flex', 
            alignItems: 'flex-start', 
            gap: '1rem',
            padding: '1.25rem',
            background: '#fff'
          }}
        >
          <div 
            style={{ 
              background: activity.color, 
              padding: '0.75rem', 
              borderRadius: 'var(--radius-md)',
              border: `2px solid #000`, 
              boxShadow: '2px 2px 0px 0px rgba(0,0,0,1)'
            }}
          >
            {activity.icon}
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '1.125rem' }}>
              <strong style={{ color: 'var(--accent-brand)' }}>{activity.user}</strong> {activity.text}
            </p>
            <p className="text-sm font-bold" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem', color: '#666' }}>
              {activity.time}
            </p>
          </div>
        </div>
      ))}
      {activities.length < dataToLoad.length && (
        <div style={{ padding: '1rem', textAlign: 'center' }}>
          <span className="font-bold">Loading live feed...</span>
        </div>
      )}
    </div>
  );
};

export default ActivityStream;
