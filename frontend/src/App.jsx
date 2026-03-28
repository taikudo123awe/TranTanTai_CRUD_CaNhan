import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import EmployeesPage from './pages/EmployeesPage';
import TasksPage from './pages/TasksPage';
import LoginPage from './pages/LoginPage';
import { useAuth } from './context/AuthContext';
import ActionButton from './components/ActionButton';
import ProtectedRoute from './components/ProtectedRoute';

const App = () => {
  const { isAuth, uname, logout } = useAuth();

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">TaskFlow Admin</div>
        <nav className="nav">
          <NavLink
            to="/employees"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Employees
          </NavLink>
          <NavLink
            to="/tasks"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Tasks
          </NavLink>
        </nav>
        <div className="auth">
          {isAuth ? (
            <>
              <span className="auth-user">Signed in as {uname}</span>
              <ActionButton label="Sign out" onClick={logout} variant="neutral" />
            </>
          ) : (
            <NavLink to="/login" className="btn btn-primary">
              <span className="btn-plus" aria-hidden="true">+</span>
              Sign in
            </NavLink>
          )}
        </div>
      </header>

      <main className="content-shell">
        <div className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/employees" replace />} />
          <Route path="/employees" element={<EmployeesPage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route
            path="/private/employees"
            element={
              <ProtectedRoute>
                <EmployeesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/private/tasks"
            element={
              <ProtectedRoute>
                <TasksPage />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<Navigate to="/employees" replace />} />
        </Routes>
        </div>
      </main>
    </div>
  );
};

export default App;
