function IncidentList({ incidents }) {
  if (incidents.length === 0) {
    return (
      <div className="empty-state">
        <p>No incidents match the current filter.</p>
      </div>
    );
  }

  return (
    <div className="incident-list">
      {incidents.map((incident) => {
        const sev = (incident.severity || 'LOW').toLowerCase();
        return (
          <div className="incident-card" key={incident._id || incident.id}>
            <div className="card-header">
              <h3>{incident.title}</h3>
              <span className={`badge badge-${sev}`}>
                {incident.severity || 'LOW'}
              </span>
            </div>

            <div className="card-meta">
              <span><strong>Service:</strong> {incident.serviceName}</span>
              {incident.status && (
                <span><strong>Status:</strong> {incident.status}</span>
              )}
              {incident.createdAt && (
                <span>
                  <strong>Reported:</strong>{' '}
                  {new Date(incident.createdAt).toLocaleString()}
                </span>
              )}
            </div>

            <p className="card-description">{incident.description}</p>
          </div>
        );
      })}
    </div>
  );
}

export default IncidentList;
