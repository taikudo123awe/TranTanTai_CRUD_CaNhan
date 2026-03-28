import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Toast from '../components/Toast';
import { useAuth } from '../context/AuthContext';
import { apiPost } from '../utils/api';

const LoginPage = () => {
  const [uname, setUname] = useState('');
  const [pass, setPass] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await apiPost('/auth/login', { uname, password: pass });
      login(data.token, data.uname);
      setToast({ type: 'success', message: 'Dang nhap thanh cong' });
      const next = location.state?.from || '/employees';
      navigate(next, { replace: true });
    } catch (err) {
      setToast({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page login-page">
      <div className="card login-card">
        <div className="login-head">
          <h2>Welcome back</h2>
          <p>Sign in to manage employees and tasks.</p>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <label>
            Username
            <input
              value={uname}
              onChange={(e) => setUname(e.target.value)}
              placeholder="Enter username"
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              placeholder="Enter password"
              required
            />
          </label>
          <button className="btn btn-primary btn-block" type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <p className="seed-note">Seed account: admin / admin123</p>
      </div>

      <Toast
        message={toast?.message}
        type={toast?.type}
        onClose={() => setToast(null)}
      />
    </div>
  );
};

export default LoginPage;
