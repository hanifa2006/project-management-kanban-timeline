import React, { useEffect, useState, useMemo } from 'react';
import axios from 'axios';
import './App.css';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loadingTasks, setLoadingTasks] = useState(false);
  const [error, setError] = useState('');
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
  });
  const [selectedProject, setSelectedProject] = useState('Default Project');

  const projectOptions = [
    'Default Project',
    'Website Revamp',
    'Internal Tools',
    'Client Delivery',
  ];
  const columns = [
    { id: 'todo', title: 'To Do' },
    { id: 'in-progress', title: 'In Progress' },
    { id: 'done', title: 'Done' },
  ];

  const groupedTasks = useMemo(() => {
    return columns.reduce((acc, col) => {
      acc[col.id] = tasks.filter((task) => task.status === col.id);
      return acc;
    }, {});
  }, [tasks, columns]);

  const totalCount = tasks.length;

  const statusStats = useMemo(() => {
    const base = { todo: 0, 'in-progress': 0, done: 0 };
    tasks.forEach((t) => {
      if (base[t.status] !== undefined) {
        base[t.status] += 1;
      }
    });
    const percent = (count) =>
      totalCount === 0 ? 0 : Math.round((count / totalCount) * 100);
    return {
      todo: { count: base.todo, percent: percent(base.todo) },
      'in-progress': {
        count: base['in-progress'],
        percent: percent(base['in-progress']),
      },
      done: { count: base.done, percent: percent(base.done) },
    };
  }, [tasks, totalCount]);

  const timelineTasks = useMemo(() => {
    const withDates = tasks
      .filter((t) => t.dueDate)
      .map((t) => ({
        ...t,
        dueDateObj: new Date(t.dueDate),
      }))
      .sort((a, b) => a.dueDateObj - b.dueDateObj);

    return withDates.slice(0, 8); // show up to 8 upcoming tasks
  }, [tasks]);

    const fetchTasks = async () => {
    try {
      setLoadingTasks(true);
      setError('');
      const res = await axios.get(`${API_BASE_URL}/tasks`, {
        params: { project: selectedProject },
      });
      setTasks(res.data);
    } catch (err) {
      console.error('Error loading tasks', err);
      setError('Failed to load tasks. Please check the API server.');
    } finally {
      setLoadingTasks(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [selectedProject]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewTask((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) {
      return;
    }
    try {
      setError('');
      const payload = {
        title: newTask.title.trim(),
        description: newTask.description.trim(),
        status: 'todo',
        priority: newTask.priority,
        project: selectedProject,
        dueDate: newTask.dueDate || null,
      };
      const res = await axios.post(`${API_BASE_URL}/tasks`, payload);
      setTasks((prev) => [...prev, res.data]);
      setNewTask({
        title: '',
        description: '',
        priority: 'medium',
        dueDate: '',
      });
    } catch (err) {
      console.error('Error creating task', err);
      setError('Failed to create task. Try again.');
    }
  };

  const handleUpdateStatus = async (taskId, nextStatus) => {
    try {
      setError('');
      const res = await axios.patch(`${API_BASE_URL}/tasks/${taskId}`, {
        status: nextStatus,
      });
      setTasks((prev) =>
        prev.map((t) => (t._id === taskId ? res.data : t))
      );
    } catch (err) {
      console.error('Error updating task status', err);
      setError('Failed to update task status. Try again.');
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Project Management Tool (Kanban Board)</h1>
        <p>Centralize tasks and reduce manual status follow-ups.</p>
        <p className="author-line">
          Built by <span className="author-name">Shaik Hanifa</span> MERN Stack
          Developer Intern
        </p>
                <div className="project-row">
          <label className="project-label">
            Project:
            <select
              className="project-select"
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
            >
              {projectOptions.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className="header-stats">Total tasks: {totalCount}</p>
      </header>

      <section className="status-summary">
        <div className="status-pill status-pill-todo">
          <span className="status-label">To Do</span>
          <span className="status-value">
            {statusStats.todo.count} tasks · {statusStats.todo.percent}%
          </span>
        </div>
        <div className="status-pill status-pill-inprogress">
          <span className="status-label">In Progress</span>
          <span className="status-value">
            {statusStats['in-progress'].count} tasks ·{' '}
            {statusStats['in-progress'].percent}%
          </span>
        </div>
        <div className="status-pill status-pill-done">
          <span className="status-label">Done</span>
          <span className="status-value">
            {statusStats.done.count} tasks · {statusStats.done.percent}%
          </span>
        </div>
      </section>

      <section className="task-form-card">
        <h2>Create a new task</h2>
        <form className="task-form" onSubmit={handleCreateTask}>
          <input
            type="text"
            name="title"
            placeholder="Task title"
            value={newTask.title}
            onChange={handleInputChange}
            className="task-input"
          />
          <textarea
            name="description"
            placeholder="Short description (optional)"
            value={newTask.description}
            onChange={handleInputChange}
            className="task-textarea"
          />
          <input
            type="date"
            name="dueDate"
            value={newTask.dueDate}
            onChange={handleInputChange}
            className="task-input"
          />
          <div className="task-form-row">
            <select
              name="priority"
              value={newTask.priority}
              onChange={handleInputChange}
              className="task-select"
            >
              <option value="low">Low priority</option>
              <option value="medium">Medium priority</option>
              <option value="high">High priority</option>
            </select>
            <button type="submit" className="task-submit-btn">
              + Add to To Do
            </button>
          </div>
        </form>
        {error && <p className="error-text">{error}</p>}
      </section>

      {loadingTasks ? (
        <p className="loading-text">Loading tasks...</p>
      ) : (
        <main className="board-container">
          {columns.map((col) => {
            const tasksForColumn = groupedTasks[col.id] || [];
            return (
              <section key={col.id} className="kanban-column">
                <div className="column-header">
                  <h2 className="column-title">{col.title}</h2>
                  <span className="task-count">{tasksForColumn.length}</span>
                </div>
                <div className="column-tasks column-tasks-filled">
                  {tasksForColumn.length === 0 ? (
                    <p className="empty-message">No tasks yet</p>
                  ) : (
                    tasksForColumn.map((task) => (
                      <article key={task._id} className="task-card">
                        <header className="task-card-header">
                          <h3 className="task-title">{task.title}</h3>
                          <span
                            className={`priority-badge priority-${task.priority}`}
                          >
                            {task.priority}
                          </span>
                        </header>
                        {task.description && (
                          <p className="task-description">
                            {task.description}
                          </p>
                        )}
                        <div className="task-actions">
                          {task.status !== 'todo' && (
                            <button
                              type="button"
                              className="task-chip-btn"
                              onClick={() =>
                                handleUpdateStatus(
                                  task._id,
                                  task.status === 'in-progress'
                                    ? 'todo'
                                    : 'in-progress'
                                )
                              }
                            >
                              ← Back
                            </button>
                          )}
                          {task.status !== 'done' && (
                            <button
                              type="button"
                              className="task-chip-btn task-chip-primary"
                              onClick={() =>
                                handleUpdateStatus(
                                  task._id,
                                  task.status === 'todo'
                                    ? 'in-progress'
                                    : 'done'
                                )
                              }
                            >
                              Move →
                            </button>
                          )}
                        </div>
                      </article>
                    ))
                  )}
                </div>
              </section>
            );
          })}
        </main>
      )}

      {timelineTasks.length > 0 && (
        <section className="timeline-card">
          <h2 className="timeline-title">Upcoming deadlines (Timeline)</h2>
          <div className="timeline-header-row">
            <span className="timeline-col timeline-col-task">Task</span>
            <span className="timeline-col timeline-col-status">Status</span>
            <span className="timeline-col timeline-col-date">Due date</span>
            <span className="timeline-col timeline-col-bar">Timeline</span>
          </div>
          {timelineTasks.map((task) => {
            const now = new Date();
            const diffDays = Math.round(
              (task.dueDateObj - now) / (1000 * 60 * 60 * 24)
            );
            let barClass = 'timeline-bar-soon';
            if (diffDays > 14) {
              barClass = 'timeline-bar-far';
            } else if (diffDays > 7) {
              barClass = 'timeline-bar-mid';
            }

            const formattedDate = task.dueDateObj.toLocaleDateString(
              'en-IN',
              {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
              }
            );

            return (
              <div key={task._id} className="timeline-row">
                <span className="timeline-col timeline-col-task">
                  {task.title}
                </span>
                <span className="timeline-col timeline-col-status timeline-chip-status">
                  {task.status === 'todo'
                    ? 'To Do'
                    : task.status === 'in-progress'
                    ? 'In Progress'
                    : 'Done'}
                </span>
                <span className="timeline-col timeline-col-date">
                  {formattedDate}
                </span>
                <span className="timeline-col timeline-col-bar">
                  <span className={`timeline-bar ${barClass}`} />
                </span>
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}

export default App;