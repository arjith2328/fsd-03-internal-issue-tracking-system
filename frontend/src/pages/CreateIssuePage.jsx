import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createIssue } from '../api/issueApi';

export default function CreateIssuePage() {
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'IT Hardware',
    priority: 'MEDIUM'
  });
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setFieldErrors({});
    setSubmitting(true);
    try {
      const created = await createIssue(form);
      navigate(`/issues/${created.id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit issue.');
      setFieldErrors(err.response?.data?.fieldErrors || {});
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container narrow">
      <div className="page-header">
        <div>
          <h1>Report an Internal Issue</h1>
          <p>All new issues start in <strong>OPEN</strong> status and persist directly to MongoDB.</p>
        </div>
      </div>

      <section className="card">
        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="form-stack">
          <div className="form-group">
            <label htmlFor="title">Issue Title</label>
            <input
              id="title"
              name="title"
              type="text"
              required
              minLength={3}
              maxLength={120}
              placeholder="e.g., VPN disconnects every 10 minutes"
              value={form.title}
              onChange={handleChange}
            />
            {fieldErrors.title && <small className="field-error">{fieldErrors.title}</small>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category</label>
              <select id="category" name="category" value={form.category} onChange={handleChange}>
                <option value="IT Hardware">IT Hardware</option>
                <option value="Software & Access">Software & Access</option>
                <option value="Network & VPN">Network & VPN</option>
                <option value="Facilities">Facilities</option>
                <option value="HR / Operations">HR / Operations</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="priority">Priority</label>
              <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
                <option value="LOW">LOW</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HIGH">HIGH</option>
                <option value="CRITICAL">CRITICAL</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Detailed Description</label>
            <textarea
              id="description"
              name="description"
              rows={5}
              required
              minLength={10}
              maxLength={2000}
              placeholder="Describe what happened, steps to reproduce, and impact..."
              value={form.description}
              onChange={handleChange}
            />
            {fieldErrors.description && <small className="field-error">{fieldErrors.description}</small>}
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={() => navigate(-1)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Issue'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
