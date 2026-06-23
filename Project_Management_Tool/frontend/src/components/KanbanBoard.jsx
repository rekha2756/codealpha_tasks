import TaskCard from "./TaskCard";

function KanbanBoard({
    tasks,
    refreshTasks
}) {

    const todo =
    tasks.filter(
        task => task.status === "todo"
    );

    const progress =
    tasks.filter(
        task => task.status === "inprogress"
    );

    const completed =
    tasks.filter(
        task => task.status === "completed"
    );

    return (

        <div className="kanban-board">

            <div className="kanban-column todo">

                <div className="column-header">
                    📋 To Do ({todo.length})
                </div>

                {
                    todo.map(task => (

                        <TaskCard
                            key={task.id}
                            task={task}
                            refreshTasks={refreshTasks}
                        />

                    ))
                }

            </div>

            <div className="kanban-column progress">

                <div className="column-header">
                    🚀 In Progress ({progress.length})
                </div>

                {
                    progress.map(task => (

                        <TaskCard
                            key={task.id}
                            task={task}
                            refreshTasks={refreshTasks}
                        />

                    ))
                }

            </div>

            <div className="kanban-column completed">

                <div className="column-header">
                    ✅ Completed ({completed.length})
                </div>

                {
                    completed.map(task => (

                        <TaskCard
                            key={task.id}
                            task={task}
                            refreshTasks={refreshTasks}
                        />

                    ))
                }

            </div>

        </div>
    );
}

export default KanbanBoard;