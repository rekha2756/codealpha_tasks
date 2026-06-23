import { Link } from "react-router-dom";

function ProjectCard({ project }) {

    return (

        <div className="project-card">

            <h4>{project.name}</h4>

            <p>
                {project.description}
            </p>

            <Link
                to={`/project/${project.id}`}
                className="btn btn-primary"
            >
                Open Board
            </Link>

        </div>
    );
}

export default ProjectCard;