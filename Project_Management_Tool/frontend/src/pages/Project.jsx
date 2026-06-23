import { useParams } from "react-router-dom";
import { useState,useEffect } from "react";

import api from "../api";

import Navbar from "../components/Navbar";
import KanbanBoard from "../components/KanbanBoard";

function Project(){

    const { id } = useParams();

    const [tasks,setTasks]=useState([]);

    const [title,setTitle]=useState("");
    const [description,setDescription]=useState("");

    const token =
    localStorage.getItem("token");

    const loadTasks = async()=>{

        const res = await api.get(
            `/tasks/${id}`,
            {
                headers:{
                    Authorization:token
                }
            }
        );

        setTasks(res.data);
    };

    const createTask = async()=>{

        await api.post(
            "/tasks",
            {
                project_id:id,
                title,
                description
            },
            {
                headers:{
                    Authorization:token
                }
            }
        );

        loadTasks();
    };

    useEffect(()=>{

        loadTasks();

    },[]);

    return(

        <>
        <Navbar/>

        <div className="container mt-4">

            <div className="card p-4 shadow mb-4">

                <h3>Create Task</h3>

                <input
                    className="form-control mb-3"
                    placeholder="Title"
                    onChange={(e)=>
                        setTitle(e.target.value)
                    }
                />

                <textarea
                    className="form-control mb-3"
                    placeholder="Description"
                    onChange={(e)=>
                        setDescription(e.target.value)
                    }
                />

                <button
                    className="btn btn-success"
                    onClick={createTask}
                >
                    Create Task
                </button>

            </div>

            <KanbanBoard
    tasks={tasks}
    refreshTasks={loadTasks}
/>

        </div>

        </>
    );
}

export default Project;