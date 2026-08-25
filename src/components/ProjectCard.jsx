function ProjectCard({ title, description, tech, github, live, image, status }) {
    return (
        <div className="project-card">

            {image && (
                <img
                    src={image}
                    alt={`${title} project`}
                    className="project-image"
                />
            )}

            <div className="project-content">

                <h3>{title}</h3>

                <p>{description}</p>

                <span>{tech}</span>
                {status && (
              <span className="project-status">
                🚧 {status}
              </span>
)}

                <div className="project-buttons">

                    <a
                        href={github}
                        target="_blank"
                        rel="noreferrer"
                    >
                        GitHub
                    </a>

                    {live && (
                        <a
                            href={live}
                            target="_blank"
                            rel="noreferrer"
                        >
                            Live Demo
                        </a>
                    )}

                </div>

            </div>

        </div>
    );
}

export default ProjectCard;