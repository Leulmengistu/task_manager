function TaskItem({ task, onEdit, onDelete }) {

    return (
        <div className="task-item">

            <div className="task-details">

                <h3>{task.title}</h3>

                <p>{task.description}</p>

                <span className={`status ${task.status.toLowerCase()}`}>
                    {task.status.replace("_", " ")}
                </span>

            </div>

            <div className="task-actions">

                <button
                    className="edit-button"
                    onClick={() => onEdit(task)}
                >
                    Edit
                </button>

                <button
                    className="delete-button"
                    onClick={() => onDelete(task.id)}
                >
                    Delete
                </button>

            </div>

        </div>
    );
}

export default TaskItem;