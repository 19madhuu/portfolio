function Projects(){
    const projects = [
        {
            title: "Myntra Clone",
            type: "Frontend",
            technologies: "HTML5, CSS3, Javascript",
            description: 
            "Build a frontend clone of Myntra using HTML and CSS. Created multiple Pages like Home, Product Listing, and Product Detail. Added navigation menu, hover effects and product cart."
        },
        {
            title: "Expense Tracker",
            type: "MERN Stack",
            technologies: "MongoDB, Express.js, React.js, Node.js",
            description:
            "Built a simple tracker app using the MERN stack to add, view, update and delete income and expense records"
        }
    ];
    return(
        <section id="projects">
            <h2>Projects</h2>

            {
                projects.map((project)=>(
                    <div key={project.title}>
                        <h3>{project.title}</h3>
                        <p>{project.type}</p>
                        <p><strong>Techonologies:</strong>{project.technologies}</p>
                        <p>{project.description}</p>
                    </div>
                ))
            }
        </section>
    );
}

export default Projects;