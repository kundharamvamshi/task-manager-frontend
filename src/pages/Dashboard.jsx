import { useEffect, useState } from 'react';
import API from '../services/api';

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({ title: '', description: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState(null);

  const loadTasks = async () => {
    try {
      setError('');
      setLoading(true);
      const response = await API.get('/tasks');
      setTasks(response.data || []);
    } catch (err) {
      setError(err.response?.data?.error || 'Could not load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleAddTask = async (event) => {
    event.preventDefault();
    if (!formData.title.trim()) {
      setError('Task title is required');
      return;
    }

    try {
      setSaving(true);
      setError('');

      if (editingTaskId) {
        const response = await API.put(`/tasks/${editingTaskId}`, formData);
        setTasks((current) =>
          current.map((task) => (String(task.id) === String(editingTaskId) ? response.data : task))
        );
      } else {
        const response = await API.post('/tasks', formData);
        setTasks((current) => [response.data, ...current]);
      }

      setFormData({ title: '', description: '' });
      setEditingTaskId(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Could not save task');
    } finally {
      setSaving(false);
    }
  };

  const handleStartEdit = (task) => {
    setEditingTaskId(task.id);
    setFormData({
      title: task.title || '',
      description: task.description || '',
    });
    setError('');
  };

  const handleCancelEdit = () => {
    setEditingTaskId(null);
    setFormData({ title: '', description: '' });
    setError('');
  };

  const handleDelete = async (taskId) => {
    try {
      await API.delete(`/tasks/${taskId}`);
      setTasks((current) => current.filter((task) => String(task.id) !== String(taskId)));
      if (String(editingTaskId) === String(taskId)) {
        handleCancelEdit();
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Could not delete task');
    }
  };

  return (
    <section className="page-stack">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h2>Your task list</h2>
        </div>
        <button type="button" className="secondary-button" onClick={loadTasks}>
          Refresh
        </button>
      </div>

      <form className="task-form" onSubmit={handleAddTask}>
        <div>
          <label htmlFor="title">Task title</label>
          <input
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Write a short title"
          />
        </div>

        <div>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Optional notes"
            rows="3"
          />
        </div>

        <div className="task-form-actions">
          <button type="submit" disabled={saving}>
            {saving ? 'Saving...' : editingTaskId ? 'Update task' : 'Add task'}
          </button>
          {editingTaskId && (
            <button type="button" className="secondary-button" onClick={handleCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>

      {error && <p className="error-text">{error}</p>}

      <div className="task-list">
        {loading ? (
          <p className="muted">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <h3>No tasks yet</h3>
            <p>Add your first task above. Keep it simple and short.</p>
          </div>
        ) : (
          tasks.map((task) => (
            <article className="task-card" key={task.id}>
              <div>
                <h3>{task.title}</h3>
                <p>{task.description || 'No description added.'}</p>
              </div>
              <div className="task-actions">
                <button type="button" className="text-button" onClick={() => handleStartEdit(task)}>
                  Edit
                </button>
                <button type="button" className="text-button danger" onClick={() => handleDelete(task.id)}>
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export default Dashboard;
