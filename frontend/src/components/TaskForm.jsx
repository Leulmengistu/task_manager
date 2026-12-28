import { useEffect, useState } from "react";

function TaskForm({ selectedTask, onSubmit, onCancel }) {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("TODO");

    useEffect(() => {

        if (selectedTask) {

            setTitle(selectedTask.title);
            setDescription(selectedTask.description || "");
            setStatus(selectedTask.status);

        } else {

            setTitle("");
            setDescription("");
            setStatus("TODO");

        }

    }, [selectedTask]);

    const handleSubmit = (event) => {

        event.preventDefault();

        onSubmit({
            title,
            description,
            status
        });

    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>

            <h2>
                {selectedTask ? "Edit Task" : "Create Task"}
            </h2>

            <div className="form-group">

                <label>Task Title</label>

                <input
                    type="text"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder="Enter task title"
                    maxLength={100}
                    required
                />

            </div>

            <div className="form-group">

                <label>Description</label>

                <textarea
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="Enter task description"
                    maxLength={500}
                />

            </div>

            {selectedTask && (

                <div className="form-group">

                    <label>Status</label>

                    <select
                        value={status}
                        onChange={(event) => setStatus(event.target.value)}
                    >

                        <option value="TODO">To Do</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="DONE">Done</option>

                    </select>

                </div>

            )}

            <div className="form-actions">

                <button type="submit">
                    {selectedTask ? "Update Task" : "Create Task"}
                </button>

                {selectedTask && (

                    <button
                        type="button"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>

                )}

            </div>

        </form>
    );
}

export default TaskForm;