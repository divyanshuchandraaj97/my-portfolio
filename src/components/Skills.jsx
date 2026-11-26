
const skillGroups = [
  {
    title: "Frontend Development",
    skills: ["JavaScript", "React.js", "HTML5", "CSS3", "Bootstrap 5", "Redux", "TypeScript"]
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "Express.js", "REST APIs", "GraphQL", "JWT Authentication"]
  },
  {
    title: "Database",
    skills: ["MySQL"]
  },
  {
    title: "Tools & Workflow",
    skills: ["Git", "GitHub", "JIRA", "Postman", "Jenkins", "GitHub Actions", "Vite"]
  }
];

function Skills() {
  return (
    <section id="skills" className="skills-section">

      <div className="section-heading">
        <p className="section-tag">MY TECHNICAL TOOLKIT</p>
        <h2>Skills & <span>Technologies.</span></h2>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.title}>
            <h3>{group.title}</h3>

            <div className="skill-list">
              {group.skills.map((skill) => (
                <span className="skill-item" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Skills;
