const EmptyState = ({
  title = 'No data available',
  description = 'There is nothing to display yet.'
}) => (
  <div className="empty-state" role="status" aria-live="polite">
    <div className="empty-icon" />
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
);

export default EmptyState;
