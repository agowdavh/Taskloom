const priorityStyles = {
  LOW: "bg-priority-lowBg text-priority-low",
  MEDIUM: "bg-priority-mediumBg text-priority-medium",
  HIGH: "bg-priority-highBg text-priority-high"
};

const statusStyles = {
  TODO: "bg-status-todoBg text-status-todo",
  IN_PROGRESS: "bg-status-progressBg text-status-progress",
  COMPLETED: "bg-status-doneBg text-status-done"
};

const statusLabels = {
  TODO: "To do",
  IN_PROGRESS: "In progress",
  COMPLETED: "Completed"
};

export const PriorityBadge = ({ priority }) => (
  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wide ${priorityStyles[priority] || "bg-status-todoBg text-status-todo"}`}>
    {priority}
  </span>
);

export const StatusBadge = ({ status }) => (
  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[status] || "bg-status-todoBg text-status-todo"}`}>
    {statusLabels[status] || status}
  </span>
);
