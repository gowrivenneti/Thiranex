function Projects() {
  const projects = [
    {
      title: "E-Waste Awareness Platform",
      description:
        "AI-powered platform that helps users identify electronic waste and learn responsible disposal methods. The system promotes sustainable recycling practices through awareness and education.",
      tech: ["React", "Node.js", "MongoDB", "Gemini API"],
      live: "https://recycle-kappa.vercel.app/",
      github: "https://github.com/Creators-6/recycle"
    },

    {
      title: "CivicConnect - Civic Issue Reporting System",
      description:
        "A platform that enables citizens to report civic issues such as road damage, garbage accumulation, water leakage, and streetlight failures while tracking their resolution status.",
      tech: ["React Native", "Firebase", "Expo"],
      live: "#",
      github: "https://github.com/gowrivenneti/civic_issue"
    },
    {
      title: "FindIt - Lost & Found System",
      description:
        "A web application designed to help users report, search, and recover lost items. Users can upload item details and images, making it easier to reconnect owners with their belongings.",
      tech: ["React", "Firebase", "Firestore", "Node.js"],
      live: "#",
      github: "https://github.com/gowrivenneti/ShopEZ"
    }

  ];

  return (
    <section id="projects" className="projects">
      <h2>Featured Projects</h2>

      <div className="project-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-tech">
              {project.tech.map((item, i) => (
                <span key={i}>{item}</span>
              ))}
            </div>

            <div className="project-buttons">
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
              >
                Live Demo
              </a>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;