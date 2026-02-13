import React from 'react';

export default function TaskList({ tasks, onEdit, onDelete }) {
  const getPriorityBadge = (priority) => {
    const colors = {
      low: 'badge bg-info',
      medium: 'badge bg-warning',
      high: 'badge bg-danger',
    };
    return colors[priority] || 'badge bg-secondary';
  };

  const getStatusBadge = (status) => {
    const colors = {
      pending: 'badge bg-secondary',
      'in-progress': 'badge bg-primary',
      completed: 'badge bg-success',
    };
    return colors[status] || 'badge bg-secondary';
  };

  if (tasks.length === 0) {
    return (
      <div className="alert alert-info text-center py-5">
        <h5>No tasks found</h5>
        <p>Create a new task to get started!</p>
      </div>
    );
  }

  return (
    <div className="row">
      {tasks.map((task) => (
        <div key={task._id} className="col-md-6 col-lg-4 mb-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <h5 className="card-title mb-0">{task.title}</h5>
                <span className={getPriorityBadge(task.priority)}>{task.priority}</span>
              </div>
              <p className="card-text text-muted small">{task.description}</p>
              <div className="mb-3">
                <span className={getStatusBadge(task.status)}>{task.status}</span>
              </div>
              {task.dueDate && (
                <p className="card-text small mb-3">
                  <strong>Due:</strong> {new Date(task.dueDate).toLocaleDateString()}
                </p>
              )}
              <div className="d-flex gap-2">
                <button
                  className="btn btn-sm btn-primary"
                  onClick={() => onEdit(task)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => {
                    if (window.confirm('Are you sure?')) {
                      onDelete(task._id);
                    }
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
