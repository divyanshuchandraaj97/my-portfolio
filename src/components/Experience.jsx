
function Experience() {
  return (
    <section id="experience" className="experience-section">

      <div className="section-heading">
        <p className="section-tag">MY PROFESSIONAL JOURNEY</p>
        <h2>Work <span>Experience.</span></h2>
      </div>

      <div className="experience-list">

        <article className="experience-item">
          <div className="experience-period">CURRENT ENGAGEMENT</div>
          <div className="experience-content">
            <h3>Frontend Developer</h3>
            <h4>CGI · BFSI</h4>
            <p>
              Working on frontend development using React.js,
              building reusable UI components and integrating
              RESTful and GraphQL APIs.
            </p>
            <ul>
              <li>Managed application state using Redux.</li>
              <li>Improved performance through lazy loading,
                dynamic imports and code splitting.</li>
              <li>Collaborated with backend, QA and UX teams
                in Agile sprints.</li>
              <li>Used TypeScript, ESLint, Git, JIRA and
                Postman in the development workflow.</li>
              <li>Worked with Jenkins, GitHub Actions and
                Grafana for CI/CD and production monitoring.</li>
            </ul>
          </div>
        </article>

        <article className="experience-item">
          <div className="experience-period">8 MONTHS</div>
          <div className="experience-content">
            <h3>Support Operations</h3>
            <h4>CGI · NetApp — Project Keystone</h4>
            <p>
              Worked in a support operations engagement
              supporting the Project Keystone environment.
            </p>
          </div>
        </article>

        <article className="experience-item">
          <div className="experience-period">8 MONTHS</div>
          <div className="experience-content">
            <h3>Administrator</h3>
            <h4>CGI · Circle K — Veeam Backup & Replication</h4>
            <p>
              Worked as an administrator in a project
              focused on Veeam Backup & Replication.
            </p>
          </div>
        </article>

      </div>

    </section>
  );
}

export default Experience;
