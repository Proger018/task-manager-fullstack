import React from 'react';

function Badge({ status }) {
  const cls =
    status === 'completed' ? 'status-completed' :
    status === 'in-progress' ? 'status-in-progress' :
    'status-pending';
  return <span className={`task-status ${cls}`}>{status}</span>;
}

export default function TaskList({ tasks, onUpdate, onDelete, onToggleStatus }) {
  if (!tasks.length) {
    return (
      <div className="empty-state">
        <h3>No tasks</h3>
        <p>Add your first task above.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <div
          key={task.id}
          className={`task-card ${task.priority}-priority`}
        >
          <div className="task-header">
            <div className="task-title">{task.title}</div>
            <Badge status={task.status} />
          </div>

          {task.description && <div className="task-description">{task.description}</div>}

          <div className="task-meta">
            <span>Priority: <b>{task.priority}</b></span>
            <span>ID: {task.id}</span>
          </div>

          <div className="task-actions">
            <button className="btn btn-success" onClick={() => onToggleStatus(task)}>
              Toggle done
            </button>

            <button
              className="btn btn-primary"
              onClick={() => {
                const newPriority = prompt('Set priority (low/medium/high):', task.priority);
                if (!newPriority) return;
                const val = newPriority.trim().toLowerCase();
                if (!['low','medium','high'].includes(val)) return alert('Invalid priority');
                onUpdate(task.id, { priority: val });
              }}
            >
              Change priority
            </button>

            <button className="btn btn-danger" onClick={() => onDelete(task.id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
