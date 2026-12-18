import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getIssueById, updateIssueStatus } from '../api/issueApi';
import { useAuth } from '../context/AuthContext';
import { PriorityBadge, StatusBadge } from '../components/StatusBadge';

const NEXT_STATUS = {
  OPEN: 'IN_PROGRESS',
  IN_PROGRESS: 'RESOLVED',
  RESOLVED: null
};

export default function IssueDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const isAdmin = user?.role === 'ADMIN';

  const [issue, setIssue] = useState(null);
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    getIssueById(id)
      .then(setIssue)
      .catch((err) => setError(err.response?.data?.message || 'Unable to load issue.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleTransition = async (targetStatus) => {
    setError('');
    setSuccess('');
    setUpdating(true);
    try {
      const updated = await updateIssueStatus(id, { status: targetStatus, note });
      setIssue(updated);
      setNote('');
      setSuccess(`Status updated to ${updated.status}.`);
    } catch (err) {
      setError(err.response?.data?.message || 'Status update rejected.');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="page-container"><p className="muted">Loading issue...</p></div>;
  if (!issue) {
    return (
      <div className="page-container">
        <div className="alert alert-error">{error || 'Issue not found.'}</div>
        <Link to="/issues" className="btn btn-outline">← Back to Issues</Link>
      </div>
    );
  }

  const nextStatus = NEXT_STATUS[issue.status];

  return (
    <div className="page-container narrow">
      <div className="page-header">
        <div>
          <Link to="/issues" className="link-subtle">← Back to Issues</Link>
          <h1 style={{ marginTop: 8 }}>{issue.title}</h1>
          <div className="meta-row">
            <StatusBadge status={issue.status} />
            <PriorityBadge priority={issue.priority} />
            <span className="muted">{issue.category}</span>
          </div>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <section className="card">
        <h2>Description</h2>
        <p className="description-text">{issue.description}</p>
        <div className="meta-grid">
          <div>
            <span className="meta-label">Reported By</span>
            <div>{issue.createdByName} ({issue.createdByEmail})</div>
          </div>
          <div>
            <span className="meta-label">Created At</span>
            <div>{new Date(issue.createdAt).toLocaleString()}</div>
          </div>
          <div>
            <span className="meta-label">Last Updated</span>
            <div>{new Date(issue.updatedAt || issue.createdAt).toLocaleString()}</div>
          </div>
          <div>
            <span className="meta-label">Issue ID</span>
            <div className="mono">{issue.id}</div>
          </div>
        </div>
      </section>

      {isAdmin && (
        <section className="card">
          <h2>Status Management (Admin Only)</h2>
          <p className="muted">
            Enforced workflow: <strong>OPEN → IN_PROGRESS → RESOLVED</strong>. Skipping or reverting is rejected by the backend.
          </p>

          {nextStatus ? (
            <div className="form-stack" style={{ marginTop: 12 }}>
              <div className="form-group">
                <label htmlFor="note">Status Note (optional)</label>
                <input
                  id="note"
                  type="text"
                  placeholder={`Reason for moving to ${nextStatus}...`}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>
              <div className="form-actions left">
                <button
                  className="btn btn-primary"
                  disabled={updating}
                  onClick={() => handleTransition(nextStatus)}
                >
                  {updating ? 'Updating...' : `Advance Status to ${nextStatus}`}
                </button>
              </div>
            </div>
          ) : (
            <div className="alert alert-success" style={{ marginTop: 12 }}>
              This issue is <strong>RESOLVED</strong>. No further transitions are permitted.
            </div>
          )}
        </section>
      )}

      <section className="card">
        <h2>Status History</h2>
        <div className="timeline">
          {(issue.statusHistory || []).map((entry, idx) => (
            <div key={idx} className="timeline-item">
              <div className="timeline-dot" />
              <div>
                <div className="timeline-title">
                  {entry.fromStatus ? `${entry.fromStatus} → ${entry.toStatus}` : `Created as ${entry.toStatus}`}
                </div>
                <div className="muted">
                  {entry.changedByName} ({entry.changedByEmail}) · {new Date(entry.changedAt).toLocaleString()}
                </div>
                {entry.note && <div className="timeline-note">{entry.note}</div>}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
