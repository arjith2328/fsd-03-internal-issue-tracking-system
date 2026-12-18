import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllIssues } from '../api/issueApi';
import { PriorityBadge, StatusBadge } from '../components/StatusBadge';

export default function AdminDashboard() {
  const [issues, setIssues] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadIssues = (status) => {
    setLoading(true);
    setError('');
    getAllIssues(status || undefined)
      .then(setIssues)
      .catch(() => setError('Failed to load organization issues.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadIssues(filter);
  }, [filter]);

  const counts = {
    total: issues.length,
    open: issues.filter((i) => i.status === 'OPEN').length,
    inProgress: issues.filter((i) => i.status === 'IN_PROGRESS').length,
    resolved: issues.filter((i) => i.status === 'RESOLVED').length
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Admin Issue Console</h1>
          <p>Review all employee-reported issues and advance statuses strictly: OPEN → IN_PROGRESS → RESOLVED.</p>
        </div>
        <select
          className="filter-select"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="OPEN">OPEN</option>
          <option value="IN_PROGRESS">IN_PROGRESS</option>
          <option value="RESOLVED">RESOLVED</option>
        </select>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Visible Issues</span>
          <strong className="stat-value">{counts.total}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Open</span>
          <strong className="stat-value text-blue">{counts.open}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">In Progress</span>
          <strong className="stat-value text-amber">{counts.inProgress}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Resolved</span>
          <strong className="stat-value text-green">{counts.resolved}</strong>
        </div>
      </div>

      <section className="card">
        <div className="card-header">
          <h2>All Reported Issues</h2>
        </div>

        {loading ? (
          <p className="muted">Loading issues...</p>
        ) : issues.length === 0 ? (
          <div className="empty-state">
            <p>No issues match the selected filter.</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Reporter</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {issues.map((issue) => (
                  <tr key={issue.id}>
                    <td className="td-title">{issue.title}</td>
                    <td>
                      <div>{issue.createdByName}</div>
                      <small className="muted">{issue.createdByEmail}</small>
                    </td>
                    <td>{issue.category}</td>
                    <td><PriorityBadge priority={issue.priority} /></td>
                    <td><StatusBadge status={issue.status} /></td>
                    <td className="muted">{new Date(issue.createdAt).toLocaleDateString()}</td>
                    <td>
                      <Link to={`/issues/${issue.id}`} className="btn btn-outline btn-sm">
                        Manage
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
