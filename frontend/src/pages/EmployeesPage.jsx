import { useEffect, useState } from 'react';
import ActionButton from '../components/ActionButton';
import EmptyState from '../components/EmptyState';
import Modal from '../components/Modal';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import Toast from '../components/Toast';
import { apiGet, apiPatch, apiPost, apiPut } from '../utils/api';
import { useAuth } from '../context/AuthContext';

const unameRegex = /^[A-Za-z][A-Za-z0-9]{3,7}$/;

const emptyForm = {
  uname: '',
  Employeename: '',
  password: '',
  isactive: true
};

const EmployeesPage = () => {
  const { isAuth, token } = useAuth();
  const [employees, setEmployees] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showView, setShowView] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const loadEmployees = async () => {
    setTableLoading(true);
    try {
      const url = isAuth ? '/private/employees' : '/public/employees';
      const data = await apiGet(url, token);
      setEmployees(data || []);
    } finally {
      setTableLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees().catch((err) => {
      setToast({ type: 'error', message: err.message });
    });
  }, [isAuth, token]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEdit = (employee) => {
    setEditingId(employee._id);
    setForm({
      uname: employee.uname || '',
      Employeename: employee.Employeename || '',
      password: '',
      isactive: employee.isactive ?? true
    });
    setShowForm(true);
  };

  const openView = async (employee) => {
    try {
      const url = isAuth
        ? `/private/employees/${employee._id}`
        : `/public/employees/${employee._id}`;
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
      const uname = form.uname.trim();
      const employeeName = form.Employeename.trim();

      if (!uname || !employeeName) {
        throw new Error('uname va Employeename la bat buoc');
      }
      if (!unameRegex.test(uname)) {
        throw new Error('uname phai tu 4-8 ky tu, bat dau bang chu cai, chi gom chu va so');
      }
      if (!editingId && !form.password.trim()) {
        throw new Error('password la bat buoc khi tao moi');
      }

      const payload = {
        uname,
        Employeename: employeeName,
        isactive: form.isactive
      };
      if (form.password) {
        payload.password = form.password;
      }

      if (editingId) {
        await apiPut(`/private/employees/${editingId}`, payload, token);
        setToast({ type: 'success', message: 'Cap nhat employee thanh cong' });
      } else {
        await apiPost('/private/employees', payload, token);
        setToast({ type: 'success', message: 'Tao moi employee thanh cong' });
      }

      setShowForm(false);
      await loadEmployees();
    } catch (err) {
      setToast({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  const toggleStatus = async (employee) => {
    const nextStatus = !employee.isactive;
    const ok = window.confirm(
      `Xac nhan ${nextStatus ? 'Hien' : 'An'} employee "${employee.Employeename}"?`
    );
    if (!ok) return;

    try {
      await apiPatch(
        `/private/employees/${employee._id}/status`,
        { isactive: nextStatus },
        token
      );
      setToast({ type: 'success', message: 'Cap nhat trang thai employee thanh cong' });
      await loadEmployees();
    } catch (err) {
      setToast({ type: 'error', message: err.message });
    }
  };

  return (
    <div className="page">
      <PageHeader
        title="Employees"
        description="Collection employees: uname, Employeename, password hash, isactive."
        action={
          isAuth ? (
            <button className="btn btn-primary" onClick={openCreate}>
              <span className="btn-plus" aria-hidden="true">+</span>
              Add Employee
            </button>
          ) : null
        }
      />

      <section className="card table-card">
        <div className="table-toolbar">
          <div className="table-meta">
            <h3>Employees</h3>
            <p>{employees.length} records</p>
          </div>
          <div className="table-search-placeholder">
            <input disabled value="" placeholder="Search UI placeholder" />
          </div>
        </div>

        {tableLoading ? <div className="table-loading">Loading employees...</div> : null}

        {!tableLoading && employees.length === 0 ? (
          <EmptyState
            title="No employees found"
            description="Create a new employee record."
          />
        ) : null}

        {!tableLoading && employees.length > 0 ? (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Employee name</th>
                  {isAuth ? <th>Username</th> : null}
                  {isAuth ? <th>Status</th> : null}
                  <th>Created at</th>
                  <th className="th-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((employee) => (
                  <tr key={employee._id}>
                    <td className="cell-primary">{employee.Employeename}</td>
                    {isAuth ? <td>{employee.uname}</td> : null}
                    {isAuth ? <td><StatusBadge active={employee.isactive} /></td> : null}
                    <td>{new Date(employee.created_at).toLocaleString()}</td>
                    <td>
                      <div className="actions">
                        <ActionButton label="View" variant="secondary" onClick={() => openView(employee)} />
                        {isAuth ? (
                          <ActionButton label="Edit" variant="warning" onClick={() => openEdit(employee)} />
                        ) : null}
                        {isAuth ? (
                          <ActionButton
                            label={employee.isactive ? 'Hide' : 'Show'}
                            variant="neutral"
                            onClick={() => toggleStatus(employee)}
                          />
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </section>

      <Modal
        isOpen={showView}
        title="Employee Details"
        onClose={() => setShowView(false)}
        footer={
          <button className="btn btn-primary" onClick={() => setShowView(false)}>
            Close
          </button>
        }
      >
        {selected ? (
          <div className="detail">
            <div><strong>Employee name:</strong> {selected.Employeename}</div>
            {isAuth ? <div><strong>Username:</strong> {selected.uname}</div> : null}
            {isAuth ? (
              <div>
                <strong>Status:</strong> <StatusBadge active={selected.isactive} />
              </div>
            ) : null}
            <div><strong>Created at:</strong> {new Date(selected.created_at).toLocaleString()}</div>
          </div>
        ) : null}
      </Modal>

      <Modal
        isOpen={showForm}
        title={editingId ? 'Update Employee' : 'Create Employee'}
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
            Username (uname)
            <input
              value={form.uname}
              onChange={(e) => setForm({ ...form, uname: e.target.value })}
              pattern="[A-Za-z][A-Za-z0-9]{3,7}"
              minLength={4}
              maxLength={8}
              title="4-8 ky tu, bat dau bang chu cai, chi gom chu va so"
              required
            />
          </label>
          <label>
            Employee name
            <input
              value={form.Employeename}
              onChange={(e) => setForm({ ...form, Employeename: e.target.value })}
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder={editingId ? 'Leave empty to keep current password' : ''}
              required={!editingId}
            />
          </label>
          <label className="inline">
            <input
              type="checkbox"
              checked={form.isactive}
              onChange={(e) => setForm({ ...form, isactive: e.target.checked })}
            />
            Active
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

export default EmployeesPage;
