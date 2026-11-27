import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || submitting) return;
    setSubmitting(true);
    await onAdd({
      title: title.trim(),
      description: description.trim(),
      completed: false,
    });
    setTitle("");
    setDescription("");
    setSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="task-form-card">
      <div className="input-group">
        <input
          type="text"
          className="input-title"
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={100}
          required
        />
        <input
          type="text"
          className="input-desc"
          placeholder="Add notes or description (optional)..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={500}
        />
      </div>
      <button type="submit" className="btn-primary" disabled={submitting}>
        {submitting ? "Adding..." : "+ Add Task"}
      </button>
    </form>
  );
}