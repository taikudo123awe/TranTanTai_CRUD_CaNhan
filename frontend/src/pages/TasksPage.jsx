import { useEffect, useState } from 'react';
import ActionButton from '../components/ActionButton';
import EmptyState from '../components/EmptyState';
import Modal from '../components/Modal';
import PageHeader from '../components/PageHeader';
import Toast from '../components/Toast';
import { apiDelete, apiGet, apiPatch, apiPost, apiPut } from '../utils/api';
import { useAuth } from '../context/AuthContext';

const emptyForm = {
  task_name: '',
  description: '',
  status: 1
};

const statusView = (status) => {
  if (status === 2) {
    return { cls: 'is-active', label: 'Finished' };
  }
  if (status === 1) {
    return { cls: 'is-processing', label: 'Processing' };
  }
  return { cls: 'is-deleted', label: 'Deleted' };
};

const TasksPage = () => {
  const { isAuth, token, uname } = useAuth();
  const isAdmin = isAuth && uname === 'admin';
  const [tasks, setTasks] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showView, setShowView] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const loadTasks = async () => {
    setTableLoading(true);
    try {
      const url = isAuth ? '/private/tasks' : '/public/tasks';
      const data = await apiGet(url, token);
      setTasks(data || []);
    } finally {
      setTableLoading(false);
    }
  };

  useEffect(() => {
    loadTasks().catch((err) => {
      setToast({ type: 'error', message: err.message });
    });
  }, [isAuth, token, isAdmin]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEdit = (task) => {
    setEditingId(task._id);
    setForm({
      task_name: task.task_name || '',
      description: task.description || '',
      status: task.status ?? 1
    });
    setShowForm(true);
  };

  const openView = async (task) => {
    try {
      const url = isAuth
        ? `/private/tasks/${task._id}`
        : `/public/tasks/${task._id}`;
      const detail = await apiGet(url, token);
      setSelected(detail);
      setShowView(true);
    } catch (err) {
      setToast({ type: 'error', message: err.message });
    }
  };

  const submitForm = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (!form.task_name.trim()) {
        throw new Error('task_name la bat buoc');
      }

      const payload = {
        task_name: form.task_name,
        description: form.description,
        status: Number(form.status)
      };

      if (editingId) {
        await apiPut(`/private/tasks/${editingId}`, payload, token);
        setToast({ type: 'success', message: 'Cap nhat task thanh cong' });
      } else {
        await apiPost('/private/tasks', payload, token);
        setToast({ type: 'success', message: 'Tao moi task thanh cong' });
      }

      setShowForm(false);
      await loadTasks();
    } catch (err) {
      setToast({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  const softDelete = async (task) => {
    const ok = window.confirm(`Xac nhan xoa mem task "${task.task_name}"?`);
    if (!ok) return;

    try {
      await apiDelete(`/private/tasks/${task._id}`, token);
      setToast({ type: 'success', message: 'Xoa mem task thanh cong' });
      await loadTasks();
    } catch (err) {
      setToast({ type: 'error', message: err.message });
    }
  };

  const restoreTask = async (task) => {
    const ok = window.confirm(`Xac nhan khoi phuc task "${task.task_name}"?`);
    if (!ok) return;

    try {
      await apiPatch(`/private/tasks/${task._id}/restore`, {}, token);
      setToast({ type: 'success', message: 'Khoi phuc task thanh cong' });
      await loadTasks();
    } catch (err) {
      setToast({ type: 'error', message: err.message });
    }
  };

  return (
    <div className="page">
      <PageHeader
        title="Tasks"
        description="Collection tasks: task_name, slug, description, status(0/1/2), assigned_by."
        action={
          isAuth ? (
            <button className="btn btn-primary" onClick={openCreate}>
              <span className="btn-plus" aria-hidden="true">+</span>
              Add Task
            </button>
          ) : null
        }
      />

      <section className="card table-card">
        <div className="table-toolbar">
          <div className="table-meta">
            <h3>Tasks</h3>
            <p>{tasks.length} records</p>
          </div>
          <div className="table-search-placeholder">
            <input disabled value="" placeholder="Filter UI placeholder" />
          </div>
        </div>

        {tableLoading ? <div className="table-loading">Loading tasks...</div> : null}

        {!tableLoading && tasks.length === 0 ? (
          <EmptyState
            title="No tasks found"
            description="Create a new task to start tracking."
          />
        ) : null}

        {!tableLoading && tasks.length > 0 ? (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Task name</th>
                  <th>Slug</th>
                  <th>Assigned by</th>
                  <th>Status</th>
                  <th>Created at</th>
                  <th className="th-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => {
                  const view = statusView(task.status);
                  return (
                    <tr key={task._id}>
                      <td className="cell-primary">{task.task_name}</td>
                      <td>{task.slug}</td>
                      <td>{task.assigned_by?.Employeename || 'N/A'}</td>
                      <td>
                        <span className={`status-badge ${view.cls}`}>
                          <span className="status-dot" />
                          {view.label}
                        </span>
                      </td>
                      <td>{new Date(task.created_at).toLocaleString()}</td>
                      <td>
                        <div className="actions">
                          <ActionButton label="View" variant="secondary" onClick={() => openView(task)} />
                          {isAuth && task.status !== 0 ? (
                            <ActionButton label="Edit" variant="warning" onClick={() => openEdit(task)} />
                          ) : null}
                          {isAuth && task.status !== 0 ? (
                            <ActionButton label="Soft Delete" variant="danger" onClick={() => softDelete(task)} />
                          ) : null}
                          {isAdmin && task.status === 0 ? (
                            <ActionButton label="Restore" variant="secondary" onClick={() => restoreTask(task)} />
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : null}
      </section>

      <Modal
        isOpen={showView}
        title="Task Details"
        onClose={() => setShowView(false)}
        footer={
          <button className="btn btn-primary" onClick={() => setShowView(false)}>
            Close
          </button>
        }
      >
        {selected ? (
          <div className="detail">
            <div><strong>Task name:</strong> {selected.task_name}</div>
            <div><strong>Slug:</strong> {selected.slug}</div>
            <div><strong>Description:</strong> {selected.description || 'N/A'}</div>
            <div><strong>Assigned by:</strong> {selected.assigned_by?.Employeename || 'N/A'}</div>
            <div>
              <strong>Status:</strong>{' '}
              <span className={`status-badge ${statusView(selected.status).cls}`}>
                <span className="status-dot" />
                {statusView(selected.status).label}
              </span>
            </div>
            <div><strong>Created at:</strong> {new Date(selected.created_at).toLocaleString()}</div>
          </div>
        ) : null}
      </Modal>

      <Modal
        isOpen={showForm}
        title={editingId ? 'Update Task' : 'Create Task'}
        onClose={() => setShowForm(false)}
        footer={
          <div className="row">
            <button className="btn btn-ghost" onClick={() => setShowForm(false)}>
              Cancel
            </button>
            <button className="btn btn-primary" onClick={submitForm} disabled={loading}>
              {loading ? 'Saving...' : 'Save'}
            </button>
          </div>
        }
      >
        <form className="form" onSubmit={submitForm}>
          <label>
            Task name
            <input
              value={form.task_name}
              onChange={(e) => setForm({ ...form, task_name: e.target.value })}
              required
            />
          </label>
          <label>
            Description
            <input
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </label>
          <label>
            Status
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: Number(e.target.value) })}
            >
              <option value={1}>Processing</option>
              <option value={2}>Finished</option>
            </select>
          </label>
        </form>
      </Modal>

      <Toast
        message={toast?.message}
        type={toast?.type}
        onClose={() => setToast(null)}
      />
    </div>
  );
};

export default TasksPage;
