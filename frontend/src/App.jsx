import { useEffect, useState } from 'react';
import { getIncidents, createIncident } from './services/incidentApi';
import IncidentForm from './components/IncidentForm';
import IncidentList from './components/IncidentList';
import './App.css';

function App() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState('ALL');

  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        const result = await getIncidents();
        setIncidents(Array.isArray(result) ? result : result.data || []);
      } catch (err) {
        setError('Failed to load incidents. Make sure backend server is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchIncidents();
  }, []);

  const handleIncidentCreated = async (newIncident) => {
    const result = await createIncident(newIncident);
    const createdIncident = result.data || result;
    setIncidents((prev) => [createdIncident, ...prev]);
  };

  const filteredIncidents = incidents.filter((item) => {
    const matchesSeverity =
      severityFilter === 'ALL' || item.severity === severityFilter;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      item.title?.toLowerCase().includes(query) ||
      item.serviceName?.toLowerCase().includes(query) ||
      item.description?.toLowerCase().includes(query);

    return matchesSeverity && matchesSearch;
  });

  const highCount = incidents.filter((i) => i.severity === 'HIGH').length;
  const mediumCount = incidents.filter((i) => i.severity === 'MEDIUM').length;
  const lowCount = incidents.filter((i) => i.severity === 'LOW').length;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>OpsPulse Dashboard</h1>
          <p>Real-time Incident Management & Service Monitoring</p>
        </div>
      </header>

      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Incidents</div>
          <div className="stat-value">{incidents.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">High Severity</div>
          <div className="stat-value stat-high">{highCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Medium Severity</div>
          <div className="stat-value stat-medium">{mediumCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Low Severity</div>
          <div className="stat-value stat-low">{lowCount}</div>
        </div>
      </section>

      <main className="main-grid">
        <IncidentForm onIncidentCreated={handleIncidentCreated} />

        <section>
          <div className="controls-bar">
            <input
              type="text"
              placeholder="Search by title, service, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
            >
              <option value="ALL">All Severities</option>
              <option value="HIGH">HIGH</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="LOW">LOW</option>
            </select>
          </div>

          {loading && <p>Loading incidents...</p>}
          {error && <p className="error-banner">{error}</p>}
          {!loading && !error && (
            <IncidentList incidents={filteredIncidents} />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
