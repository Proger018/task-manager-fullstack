import React, { useState } from 'react';

export default function TaskForm({ onSubmit }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'medium',
    status: 'pending'
  });
  const [submitting, setSubmitting] = useState(false);

  const update = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSubmitting(true);
    const ok = await onSubmit({
      title: form.title.trim(),
      description: form.description.trim(),
      priority: form.priority,
      status: form.status
    });
    setSubmitting(false);
    if (ok) setForm({ title: '', description: '', priority: 'medium', status: 'pending' });
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>Add Task</h2>

      <div className="form-group">
        <label>Title *</label>
        <input
          value={form.title}
          onChange={(e) => update('title', e.target.value)}
          placeholder="e.g., Prepare GitHub portfolio"
          required
        />
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea
          value={form.description}
          onChange={(e) => update('description', e.target.value)}
          placeholder="Optional details"
          rows={3}
        />
      </div>

      <div className="filters">
        <select value={form.status} onChange={(e) => update('status', e.target.value)}>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <select value={form.priority} onChange={(e) => update('priority', e.target.value)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <button className="btn btn-primary" type="submit" disabled={submitting}>
          {submitting ? 'Saving...' : 'Add'}
        </button>
      </div>
    </form>
  );
}
