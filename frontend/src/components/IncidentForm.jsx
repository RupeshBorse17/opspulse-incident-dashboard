import { useState } from 'react';

function IncidentForm({ onIncidentCreated }) {
  const [title, setTitle] = useState('');
  const [serviceName, setServiceName] = useState('');
  const [description, setDescription] = useState('');
  const [severity, setSeverity] = useState('LOW');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!title.trim() || !serviceName.trim() || !description.trim()) {
      setFormError('All fields are required.');
      return;
    }

    try {
      setSubmitting(true);
      await onIncidentCreated({
        title: title.trim(),
        serviceName: serviceName.trim(),
        description: description.trim(),
        severity,
      });

      setTitle('');
      setServiceName('');
      setDescription('');
      setSeverity('LOW');
    } catch (err) {
      setFormError('Failed to create incident.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="incident-form" onSubmit={handleSubmit}>
      <h2>Report New Incident</h2>
      {formError && <p className="error-banner">{formError}</p>}

      <div className="form-group">
        <label>Incident Title</label>
        <input
          type="text"
          placeholder="e.g., Payment API Latency Spike"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Service Name</label>
        <input
          type="text"
          placeholder="e.g., payment-service"
          value={serviceName}
          onChange={(e) => setServiceName(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Severity</label>
        <select
          value={severity}
          onChange={(e) => setSeverity(e.target.value)}
        >
          <option value="LOW">LOW</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="HIGH">HIGH</option>
        </select>
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea
          placeholder="Describe root cause, impact, or logs..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <button className="submit-btn" type="submit" disabled={submitting}>
        {submitting ? 'Creating...' : 'Create Incident'}
      </button>
    </form>
  );
}

export default IncidentForm;
