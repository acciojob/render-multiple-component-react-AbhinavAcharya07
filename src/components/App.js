import React, {Component, useState} from "react";
import '../styles/App.css';

const App = () => {
  // Array containing your dream projects data
  const projects = [
    {
      name: 'AI Personal Assistant',
      description: 'A smart virtual assistant to manage daily routines and automate tasks using local LLMs.'
    },
    {
      name: 'E-Commerce Platform',
      description: 'A full-stack online store with real-time inventory tracking and secure payment gateway integration.'
    },
    {
      name: 'Smart Home Dashboard',
      description: 'An IoT dashboard to monitor energy consumption and control home appliances remotely.'
    }
  ];

  return (
    <div id="main">
      <div className="ns-wrapper">
        {projects.map((project, index) => (
          <div key={index} className="project-item" style={{ marginBottom: '20px' }}>
            {/* Project Name tag with required data-ns-test attribute */}
            <h1 data-ns-test="project-name">{project.name}</h1>
            
            {/* Project Description tag with required data-ns-test attribute */}
            <h6 data-ns-test="project-description">{project.description}</h6>
          </div>
        ))}
      </div>
    </div>
  );
};


export default App;
