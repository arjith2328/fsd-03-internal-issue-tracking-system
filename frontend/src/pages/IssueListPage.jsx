import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllIssues, getMyIssues } from '../api/issueApi';
import { useAuth } from '../context/AuthContext';
import { PriorityBadge, StatusBadge } from '../components/StatusBadge';

export default function IssueListPage() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'ADMIN';
  const [issues, setIssues] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    const fetcher = isAdmin ? getAllIssues : getMyIssues;
    fetcher(filter || undefined)
      .then(setIssues)
      .catch(() => setError('Failed to fetch issues.'))
      .finally(() => setLoading(false));
  }, [isAdmin, filter]);

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>{isAdmin ? 'All Issues' : 'My Issues'}</h1>
          <p>{isAdmin ? 'Organization-wide issue tracker' : 'Issues you have submitted'}</p>
        </div>
        <div className="header-actions">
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
          <Link to="/issues/new" className="btn btn-primary">+ Report Issue</Link>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <section className="card">
        {loading ? (
          <p className="muted">Loading...</p>
        ) : issues.length === 0 ? (
          <div className="empty-state">
            <p>No issues found.</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  {isAdmin && <th>Reporter</th>}
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Updated</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {issues.map((issue) => (
                  <tr key={issue.id}>
                    <td className="td-title">{issue.title}</td>
                    {isAdmin && (
                      <td>
                        <div>{issue.createdByName}</div>
                        <small className="muted">{issue.createdByEmail}</small>
                      </td>
                    )}
                    <td>{issue.category}</td>
                    <td><PriorityBadge priority={issue.priority} /></td>
                    <td><StatusBadge status={issue.status} /></td>
                    <td className="muted">{new Date(issue.updatedAt || issue.createdAt).toLocaleDateString()}</td>
                    <td>
                      <Link to={`/issues/${issue.id}`} className="link-subtle">
                        {isAdmin ? 'Manage →' : 'View →'}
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
