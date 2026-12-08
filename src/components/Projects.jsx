function Projects() {
  return (
    <section id="projects">
      <h2 class="projects-heading">Projects</h2>

      <div className="projects-container">

        <div className="project">
          <h3>Myntra Clone</h3>

          <div className="project-content">
            <p className="project-type">Frontend</p>

            <p className="project-tech">
              <strong>Technologies:</strong> HTML5, CSS3, JavaScript
            </p>

            <p>
              Build a frontend clone of Myntra using HTML and CSS.
              Created multiple Pages like Home, Product Listing, and
              Product Detail. Added navigation menu, hover effects
              and product cart.
            </p>
          </div>
        </div>

        <div className="project">
          <h3>Expense Tracker</h3>

          <div className="project-content">
            <p className="project-type">MERN Stack</p>

            <p className="project-tech">
              <strong>Technologies:</strong> MongoDB, Express.js, React.js, Node.js
            </p>

            <p>
              Built a simple tracker app using the MERN stack to add,
              view, update and delete income and expense records.
            </p>
          </div>
        </div>

        <div className="project">
          <h3>ThinkBoard</h3>

          <div className="project-content">
            <p className="project-type">MERN Stack</p>

            <p className="project-tech">
              <strong>Technologies:</strong> MongoDB, Express.js, React.js, Node.js
            </p>

            <p>
              Build a Web Application where we can create notes, update them, delete them using MERN stack and also
              i have used redis and tailwind in it.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Projects;