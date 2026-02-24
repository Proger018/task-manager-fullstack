import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TaskList from './components/TaskList.jsx';
import TaskForm from './components/TaskForm.jsx';
import Filters from './components/Filters.jsx';

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState({ status: '', priority: '' });

  useEffect(() => {
    fetchTasks();
  }, [filter]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filter.status) params.append('status', filter.status);
      if (filter.priority) params.append('priority', filter.priority);
      
      const response = await axios.get(`${API_URL}/tasks?${params}`);
      setTasks(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch tasks. Please try again.');
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (taskData) => {
    try {
      const response = await axios.post(`${API_URL}/tasks`, taskData);
      setTasks([response.data, ...tasks]);
      return true;
    } catch (err) {
      setError('Failed to add task. Please try again.');
      return false;
    }
  };

  const updateTask = async (id, updates) => {
    try {
      const response = await axios.put(`${API_URL}/tasks/${id}`, updates);
      setTasks(tasks.map(t => t.id === id ? response.data : t));
      return true;
    } catch (err) {
      setError('Failed to update task. Please try again.');
      return false;
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/tasks/${id}`);
      setTasks(tasks.filter(t => t.id !== id));
      return true;
    } catch (err) {
      setError('Failed to delete task. Please try again.');
      return false;
    }
  };

  const toggleTaskStatus = async (task) => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    await updateTask(task.id, { status: newStatus });
  };

  return (
    <div className="App">
      <header className="header">
        <div className="container">
          <h1>Task Manager</h1>
        </div>
      </header>
      
      <main className="container">
        {error && <div className="error">{error}</div>}
        
        <TaskForm onSubmit={addTask} />
        
        <Filters filter={filter} setFilter={setFilter} />
        
        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : (
          <TaskList 
            tasks={tasks}
            onUpdate={updateTask}
            onDelete={deleteTask}
            onToggleStatus={toggleTaskStatus}
          />
        )}
      </main>
    </div>
  );
}

export default App;
