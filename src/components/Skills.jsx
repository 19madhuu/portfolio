function Skills() {
  const skills = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React.js",
    "Responsive Design",
    "Node.js",
    "Express.js",
    "Python",
    "REST APIs",
    "MongoDB",
    "MySQL",
    "VS Code",
    "Git",
    "OOP Concepts"
  ];

  return (
    <section id="skills">
      <h2>Technical Skills</h2>

      <div>
        <h3>Frontend Development</h3>
        <p>
          HTML5, CSS3, JavaScript, React.js, Responsive Design
        </p>
      </div>

      <div>
        <h3>Backend Development</h3>
        <p>
          Node.js, Express.js, Python, REST APIs
        </p>
      </div>

      <div>
        <h3>Database & Tools</h3>
        <p>
          MongoDB, MySQL, VS Code, npm / pip
        </p>
      </div>

      <div>
        <h3>Python Ecosystem</h3>
        <p>
          Python (Core), MySQL (Python), OOP Concepts
        </p>
      </div>
    </section>
  );
}

export default Skills;