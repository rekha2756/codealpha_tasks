import { useEffect, useState } from "react";
import api from "../api";

import Navbar from "../components/Navbar";
import ProjectCard from "../components/ProjectCard";

function Dashboard() {

    const [projects, setProjects] = useState([]);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    const token = localStorage.getItem("token");

    const loadProjects = async () => {

        try {

            const res = await api.get(
                "/projects",
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            setProjects(res.data);

        } catch (err) {

            console.log(err);

        }
    };

    const createProject = async () => {

        try {

            await api.post(
                "/projects",
                {
                    name,
                    description
                },
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            setName("");
            setDescription("");

            loadProjects();

        } catch (err) {

            console.log(err);

        }
    };

    useEffect(() => {

        loadProjects();

    }, []);

    return (

        <>
            <Navbar />

            <div className="container mt-4">

                {/* Statistics Section */}

                <div className="stats-container">

                    <div className="stat-card">
                        <h2>{projects.length}</h2>
                        <p>Total Projects</p>
                    </div>

                    <div className="stat-card">
                        <h2>React</h2>
                        <p>Frontend</p>
                    </div>

                    <div className="stat-card">
                        <h2>MySQL</h2>
                        <p>Database</p>
                    </div>

                </div>

                {/* Create Project */}

                <div className="card p-4 shadow mb-4">

                    <h3>Create Project</h3>

                    <input
                        className="form-control mb-3"
                        placeholder="Project Name"
                        value={name}
                        onChange={(e) =>
                            setName(e.target.value)
                        }
                    />

                    <textarea
                        className="form-control mb-3"
                        placeholder="Description"
                        value={description}
                        onChange={(e) =>
                            setDescription(e.target.value)
                        }
                    />

                    <button
                        className="btn btn-success"
                        onClick={createProject}
                    >
                        Create Project
                    </button>

                </div>

                {/* Projects */}

                <div className="row">

                    {
                        projects.map((project) => (

                            <div
                                className="col-md-4 mb-4"
                                key={project.id}
                            >

                                <ProjectCard
                                    project={project}
                                />

                            </div>

                        ))
                    }

                </div>

            </div>

        </>
    );
}

export default Dashboard;