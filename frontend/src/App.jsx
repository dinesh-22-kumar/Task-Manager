import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { getTasks, createTask, updateTask, deleteTask } from "./api/taskApi";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTasks = async () => {
    try {
      const res = await getTasks();
      setTasks(res.data);
      setError("");
    } catch {
      setError("Backend offline — start Spring Boot on port 8080.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleAdd = async (task) => {
    try {
      await createTask(task);
      loadTasks();
    } catch {
      setError("Failed to add task.");
    }
  };

  const handleToggle = async (task) => {
    try {
      await updateTask(task.id, { ...task, completed: !task.completed });
      loadTasks();
    } catch {
      setError("Failed to update task.");
    }
  };

  const handleUpdate = async (id, updatedTask) => {
    try {
      await updateTask(id, updatedTask);
      loadTasks();
    } catch {
      setError("Failed to save changes.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      loadTasks();
    } catch {
      setError("Failed to delete task.");
    }
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = tasks.length - completedCount;
  const progress =
    tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  const filteredTasks = tasks.filter((t) => {
    const matchesFilter =
      filter === "ALL" ||
      (filter === "COMPLETED" && t.completed) ||
      (filter === "PENDING" && !t.completed);
    const matchesSearch =
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      (t.description || "").toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="page-wrapper">
      <div className="app-container">
        <header className="app-header">
          <div>
            <span className="eyebrow">SPRING BOOT + REACT + MYSQL</span>
            <h1>TaskFlow Workspace</h1>
          </div>
          <div className="stats-pills">
            <div className="stat-box">
              <span className="stat-num">{tasks.length}</span>
              <span className="stat-label">Total</span>
            </div>
            <div className="stat-box">
              <span className="stat-num pending">{pendingCount}</span>
              <span className="stat-label">Active</span>
            </div>
            <div className="stat-box">
              <span className="stat-num done">{completedCount}</span>
              <span className="stat-label">Done</span>
            </div>
          </div>
        </header>

        <div className="progress-bar-wrap">
          <div className="progress-meta">
            <span>Overall Completion</span>
            <span>{progress}%</span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <TaskForm onAdd={handleAdd} />

        <div className="toolbar">
          <div className="filter-tabs">
            {["ALL", "PENDING", "COMPLETED"].map((tab) => (
              <button
                key={tab}
                className={`tab-btn ${filter === tab ? "active" : ""}`}
                onClick={() => setFilter(tab)}
              >
                {tab === "ALL"
                  ? "All Tasks"
                  : tab === "PENDING"
                  ? "In Progress"
                  : "Completed"}
              </button>
            ))}
          </div>
          <input
            type="text"
            className="search-input"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="loading-text">Syncing with MySQL...</div>
        ) : (
          <TaskList
            tasks={filteredTasks}
            onToggle={handleToggle}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
}