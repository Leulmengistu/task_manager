import TaskItem from "./TaskItem";

function TaskList({ tasks, onEdit, onDelete }) {

    if (tasks.length === 0) {
        return (
            <div className="empty-state">
                <h3>No tasks yet</h3>
                <p>Create your first task to get started.</p>
            </div>
        );
    }

    return (
        <div className="task-list">

            {tasks.map((task) => (

                <TaskItem
                    key={task.id}
                    task={task}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />

            ))}

        </div>
    );
}

export default TaskList;