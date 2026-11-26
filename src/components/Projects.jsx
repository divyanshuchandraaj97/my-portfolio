
const projects = [
  {
    title: "BRO BANK",
    category: "Full Stack Web Application",
    description:
      "A banking web application developed as an MCA capstone project. It provides separate customer and admin interfaces for managing accounts, beneficiaries, fund transfers and banking operations.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "JWT",
      "Bootstrap 5"
    ],
    features: [
      "Customer and admin authentication",
      "Account and beneficiary management",
      "Fund transfers and transaction history",
      "Deposit and withdrawal request management",
      "Admin dashboard, reports and analytics",
      "Transaction history PDF export"
    ],
    status: "Completed · Local development"
  }
];

function Projects() {
  return (
    <section id="projects" className="projects-section">

      <div className="section-heading">
        <p className="section-tag">SELECTED WORK</p>
        <h2>Featured <span>Projects.</span></h2>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>

            <div className="project-top">
              <span className="project-category">
                {project.category}
              </span>
              <span className="project-status">
                {project.status}
              </span>
            </div>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <h4>Key Features</h4>

            <ul className="project-features">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            <div className="project-technologies">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

          </article>
        ))}
      </div>

    </section>
  );
}

export default Projects;
