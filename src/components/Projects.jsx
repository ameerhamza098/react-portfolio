import { useState } from "react";
import ProjectCard from "./ProjectCard";
import "./Projects.css";

function Projects() {

    const [filter, setFilter] = useState("All");

    const projects = [
        {
            title: "Portfolio Website",
            description: "A responsive personal portfolio website.",
            tech: "HTML, CSS, JavaScript",
            category: "HTML",
            image: "/images/portfolio.png",
            github: "https://github.com/ameerhamza098/landing-page",
           live: "https://ameerhamza098.github.io/landing-page/",
              status: "Completed"
        },
        {
            title: "React Portfolio",
            description: "A component-based portfolio built with React.",
            tech: "React",
            category: "React",
            image: "/images/react-portfolio.png",
            github: "https://github.com/ameerhamza098/react-portfolio",
            live: "https://ameerhamza098.github.io/react-portfolio/",
              status: "Completed"        
        },
        {
            title: "CSS Project",
            description: "A responsive website built with CSS.",
            tech: "HTML, CSS",
            category: "CSS",
              image: "/images/in-progress.png",
            github: "https://github.com/yourusername/css-project",
            live: "https://yourusername.github.io/css-project",
             status: "In Progress"
        },
        {
            title: "Todo App",
            description: "A simple app to manage daily tasks.",
            tech: "JavaScript",
            category: "JavaScript",
               image: "/images/in-progress.png",
            github: "https://github.com/yourusername/todo-app",
            live: "https://yourusername.github.io/todo-app",
            status: "In Progress"
        },
        
    ];

    const filteredProjects =
        filter === "All"
            ? projects
            : projects.filter(
                (project) => project.category === filter
            );

    return (
        <section className="projects" id="projects">

            <h2>My Projects</h2>

            <div className="filter-buttons">

                <button
                    type="button"
                    className={filter === "All" ? "active" : ""}
                    onClick={() => setFilter("All")}
                >
                    All
                </button>

                <button
                    type="button"
                    className={filter === "HTML" ? "active" : ""}
                    onClick={() => setFilter("HTML")}
                >
                    HTML
                </button>

                <button
                    type="button"
                    className={filter === "CSS" ? "active" : ""}
                    onClick={() => setFilter("CSS")}
                >
                    CSS
                </button>

                <button
                    type="button"
                    className={filter === "JavaScript" ? "active" : ""}
                    onClick={() => setFilter("JavaScript")}
                >
                    JavaScript
                </button>

                <button
                    type="button"
                    className={filter === "React" ? "active" : ""}
                    onClick={() => setFilter("React")}
                >
                    React
                </button>

            </div>

            <div className="project-container">

                {filteredProjects.map((project) => (
                    <ProjectCard
                        key={project.title}
                        title={project.title}
                        description={project.description}
                        tech={project.tech}
                        category={project.category}
                        image={project.image}
                        github={project.github}
                        live={project.live}
                         status={project.status}
                    />
                ))}

            </div>

        </section>
    );
}

export default Projects;