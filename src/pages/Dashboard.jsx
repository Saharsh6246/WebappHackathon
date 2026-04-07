import React from 'react';
import ActivityStream from '../components/ActivityStream';
import CollaborateSection from '../components/CollaborateSection';
import ProjectsSection from '../components/ProjectsSection';
import CollaborationsSection from '../components/CollaborationsSection';

const Dashboard = () => {
  return (
    <div className="dashboard-grid fade-in">
      <div className="flex-col gap-8">
        <div className="flex-col gap-4">
          <h2 className="heading-2" style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Live Activity Stream</h2>
          <ActivityStream />
        </div>
        <ProjectsSection />
      </div>
      <div className="flex-col gap-8">
        <div className="flex-col gap-4">
          <h2 className="heading-2" style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Synergy Radar</h2>
          <CollaborateSection />
        </div>
        <CollaborationsSection />
      </div>
    </div>
  );
};

export default Dashboard;
