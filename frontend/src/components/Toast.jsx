import './Toast.css';

const Toast = ({ message, type = 'success', onClose }) => {
  if (!message) return null;

  return (
    <div className={`toast toast-${type}`} role="status" aria-live="polite">
      <span className="toast-message">{message}</span>
      <button className="toast-close" onClick={onClose}>
        Close
      </button>
    </div>
  );
};

export default Toast;
