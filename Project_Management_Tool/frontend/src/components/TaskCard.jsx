import api from "../api";

function TaskCard({ task, refreshTasks }) {

    const token = localStorage.getItem("token");

    const updateStatus = async (status) => {

        await api.put(
            `/tasks/${task.id}`,
            { status },
            {
                headers: {
                    Authorization: token
                }
            }
        );

        refreshTasks();
    };

    return (

        <div className="task-card">

            <h6>{task.title}</h6>

            <p>{task.description}</p>

            <select
                className="form-select mt-2"
                value={task.status}
                onChange={(e) =>
                    updateStatus(e.target.value)
                }
            >
                <option value="todo">
                    To Do
                </option>

                <option value="inprogress">
                    In Progress
                </option>

                <option value="completed">
                    Completed
                </option>

            </select>

        </div>
    );
}

export default TaskCard;