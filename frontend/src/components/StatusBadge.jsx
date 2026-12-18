import React from 'react';

export function StatusBadge({ status }) {
  const labels = {
    OPEN: 'OPEN',
    IN_PROGRESS: 'IN PROGRESS',
    RESOLVED: 'RESOLVED'
  };
  return <span className={`badge status-${status?.toLowerCase()}`}>{labels[status] || status}</span>;
}

export function PriorityBadge({ priority }) {
  return <span className={`badge priority-${priority?.toLowerCase()}`}>{priority}</span>;
}
