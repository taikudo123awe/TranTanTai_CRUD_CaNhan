const StatusBadge = ({ active, activeLabel = 'Active', inactiveLabel = 'Inactive' }) => (
  <span className={`status-badge ${active ? 'is-active' : 'is-inactive'}`}>
    <span className="status-dot" />
    {active ? activeLabel : inactiveLabel}
  </span>
);

export default StatusBadge;
