import { useState } from "react";

export default function TaskList({ tasks, onToggle, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");
  
  const [clickCounts, setClickCounts] = useState({});

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditDesc(task.description || "");
  };

  const saveEdit = async (task) => {
    if (!editTitle.trim()) return;
    await onUpdate(task.id, {
      ...task,
      title: editTitle.trim(),
      description: editDesc.trim(),
    });
    setEditingId(null);
  };

  const formatDate = (iso) => {
    if (!iso) return "";
    return new Date(iso).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  
  const handleStepClick = (task) => {
    
    if (task.completed) {
      setClickCounts((prev) => ({ ...prev, [task.id]: 0 }));
      onToggle(task);
      return;
    }

    const currentClicks = clickCounts[task.id] || 0;
    const nextClicks = currentClicks + 1;

    if (nextClicks >= 3) {
      
      setClickCounts((prev) => ({ ...prev, [task.id]: 3 }));
      onToggle(task);
    } else {
      
      setClickCounts((prev) => ({ ...prev, [task.id]: nextClicks }));
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">✓</div>
        <h3>No tasks found</h3>
        <p>Add a new task above or switch your filter view.</p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => {
        
        const clicks = task.completed ? 3 : clickCounts[task.id] || 0;
        const taskProgress = Math.min(Math.round((clicks / 3) * 100), 100);

        return (
          <li
            key={task.id}
            className={`task-card ${task.completed ? "completed" : ""}`}
          >
            {editingId === task.id ? (
              <div className="edit-box">
                <input
                  type="text"
                  className="edit-input"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                <input
                  type="text"
                  className="edit-input"
                  placeholder="Description"
                  value={editDesc}
                  onChange={(e) => setEditDesc(e.target.value)}
                />
                <div className="edit-actions">
                  <button
                    className="btn-save"
                    onClick={() => saveEdit(task)}
                  >
                    Save
                  </button>
                  <button
                    className="btn-ghost"
                    onClick={() => setEditingId(null)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="task-left">
                  <button
                    type="button"
                    className={`check-circle ${task.completed ? "checked" : ""}`}
                    onClick={() => handleStepClick(task)}
                    title={
                      task.completed
                        ? "Reset task"
                        : `Step ${clicks}/3 - Click to progress`
                    }
                  >
                    {task.completed ? "✓" : clicks > 0 ? clicks : ""}
                  </button>
                  <div className="task-content">
                    <div className="task-title-row">
                      <span className="task-title">{task.title}</span>
                      <span
                        className={`badge ${
                          task.completed ? "badge-done" : "badge-pending"
                        }`}
                      >
                        {task.completed ? "Completed" : "In Progress"}
                      </span>
                    </div>
                    {task.description && (
                      <p className="task-desc">{task.description}</p>
                    )}

                    <div className="progress-bar-wrap">
                      <div className="progress-meta">
                        <span>{taskProgress}%</span>
                      </div>
                      <div className="progress-track">
                        <div
                          className="progress-fill"
                          style={{ width: `${taskProgress}%` }}
                        />
                      </div>
                    </div>
                    {(task.createdAt || task.createAt) && (
                      <span className="task-date">
                        Created {formatDate(task.createdAt || task.createAt)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="task-actions">
                  <button
                    className="btn-icon"
                    onClick={() => startEdit(task)}
                    title="Edit task"
                  >
                    Edit
                  </button>
                  <button
                    className="btn-danger"
                    onClick={() => onDelete(task.id)}
                    title="Delete task"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        );
      })}
    </ul>
  );
}
