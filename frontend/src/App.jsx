import { useEffect, useState } from "react";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

import {
    getTasks,
    createTask,
    updateTask,
    deleteTask
} from "./services/taskService";

import "./App.css";

function App() {

    const [tasks, setTasks] = useState([]);
    const [selectedTask, setSelectedTask] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // LOAD TASKS
    const fetchTasks = async () => {

        try {

            setLoading(true);
            setError("");

            const data = await getTasks();

            setTasks(data);

        } catch (error) {

            setError("Unable to load tasks. Please check the backend.");

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // CREATE OR UPDATE TASK
    const handleSubmit = async (taskData) => {

        try {

            setError("");

            if (selectedTask) {

                await updateTask(selectedTask.id, taskData);

                setSelectedTask(null);

            } else {

                await createTask(taskData);

            }

            await fetchTasks();

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Something went wrong while saving the task."
            );

        }

    };

    // DELETE TASK
    const handleDelete = async (id) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmed) return;

        try {

            setError("");

            await deleteTask(id);

            await fetchTasks();

        } catch (error) {

            setError("Unable to delete the task.");

        }

    };

    // SELECT TASK FOR EDITING
    const handleEdit = (task) => {

        setSelectedTask(task);

    };

    return (

        <div className="app-container">

            <header className="app-header">

                <h1>Task Manager</h1>

                <p>Organize your work and track your progress.</p>

            </header>

            <main className="main-content">

                <section className="form-section">

                    <TaskForm
                        selectedTask={selectedTask}
                        onSubmit={handleSubmit}
                        onCancel={() => setSelectedTask(null)}
                    />

                </section>

                <section className="tasks-section">

                    <h2>Your Tasks</h2>

                    {error && (
                        <div className="error-message">
                            {error}
                        </div>
                    )}

                    {loading ? (

                        <p>Loading tasks...</p>

                    ) : (

                        <TaskList
                            tasks={tasks}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />

                    )}

                </section>

            </main>

        </div>

    );

}

export default App;