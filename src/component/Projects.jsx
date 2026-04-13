import React from "react";
function Projects() {
  const projectList = [
    {
      title: 'College Notes Sharing Platform',
      description: 'A platform for students to upload and download notes.'
    },
    {
      title: 'Weather App',
      description: 'A weather forecasting app using API integration.'
    },
    {
      title: 'Resume Builder',
      description: 'A tool to generate resumes dynamically.'
    }
  ];

  return (
    <section id="projects">
      <h2>Projects</h2>
      {projectList.map((project, index) => (
        <div key={index} className="project-card">
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>
      ))}
    </section>
  );
}
export default Projects;