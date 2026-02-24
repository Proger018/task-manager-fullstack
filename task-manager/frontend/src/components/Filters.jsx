import React from 'react';

export default function Filters({ filter, setFilter }) {
  return (
    <div className="filters">
      <select
        value={filter.status}
        onChange={(e) => setFilter(prev => ({ ...prev, status: e.target.value }))}
      >
        <option value="">All Statuses</option>
        <option value="pending">Pending</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>

      <select
        value={filter.priority}
        onChange={(e) => setFilter(prev => ({ ...prev, priority: e.target.value }))}
      >
        <option value="">All Priorities</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
    </div>
  );
}
