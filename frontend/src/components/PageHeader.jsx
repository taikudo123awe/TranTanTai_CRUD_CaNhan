const PageHeader = ({ title, description, action }) => (
  <div className="page-header">
    <div className="page-header-copy">
      <h1>{title}</h1>
      {description ? <p>{description}</p> : null}
    </div>
    {action ? <div className="page-header-action">{action}</div> : null}
  </div>
);

export default PageHeader;
