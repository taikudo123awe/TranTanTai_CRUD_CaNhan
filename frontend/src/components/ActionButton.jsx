const ActionButton = ({
  label,
  onClick,
  variant = 'neutral',
  type = 'button',
  disabled = false
}) => (
  <button
    type={type}
    className={`action-btn action-${variant}`}
    onClick={onClick}
    disabled={disabled}
  >
    <span className="action-icon" aria-hidden="true" />
    <span>{label}</span>
  </button>
);

export default ActionButton;
