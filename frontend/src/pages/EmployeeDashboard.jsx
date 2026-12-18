import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMyIssues } from '../api/issueApi';
import { useAuth } from '../context/AuthContext';
import { PriorityBadge, StatusBadge } from '../components/StatusBadge';

export default function EmployeeDashboard() {
  const { user } = useAuth();
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getMyIssues()
      .then(setIssues)
      .catch(() => setError('Failed to load your issues.'))
      .finally(() => setLoading(false));
  }, []);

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
          <h1>Welcome, {user?.fullName}</h1>
          <p>Track the issues you have reported and monitor their resolution progress.</p>
        </div>
        <Link to="/issues/new" className="btn btn-primary">
          + Report New Issue
        </Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Total Reported</span>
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
          <h2>Recent Issues</h2>
          <Link to="/issues" className="link-subtle">View all →</Link>
        </div>

        {loading ? (
          <p className="muted">Loading issues...</p>
        ) : issues.length === 0 ? (
          <div className="empty-state">
            <p>You have not reported any issues yet.</p>
            <Link to="/issues/new" className="btn btn-primary btn-sm">Create your first issue</Link>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {issues.slice(0, 6).map((issue) => (
                  <tr key={issue.id}>
                    <td className="td-title">{issue.title}</td>
                    <td>{issue.category}</td>
                    <td><PriorityBadge priority={issue.priority} /></td>
                    <td><StatusBadge status={issue.status} /></td>
                    <td className="muted">{new Date(issue.createdAt).toLocaleDateString()}</td>
                    <td><Link to={`/issues/${issue.id}`} className="link-subtle">View</Link></td>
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
