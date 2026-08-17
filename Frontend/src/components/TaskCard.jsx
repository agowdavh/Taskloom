import { Link } from "react-router-dom";
import { PriorityBadge, StatusBadge } from "./Badges";

const priorityBorder = {
  LOW: "border-l-priority-low",
  MEDIUM: "border-l-priority-medium",
  HIGH: "border-l-priority-high"
};

const formatDate = (dateStr) => {
  if (!dateStr) return null;
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
};

const TaskCard = ({ task }) => {
  const dueDate = formatDate(task.dueOn);

  return (
    <Link
      to={`/tasks/${task._id}`}
      className={`card block border-l-4 ${priorityBorder[task.priority] || "border-l-line"} p-4 transition-shadow hover:shadow-sm`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-sm font-semibold text-ink line-clamp-1">{task.title}</h3>
        <PriorityBadge priority={task.priority} />
      </div>

      {task.description && (
        <p className="mt-1.5 text-sm text-ink/60 line-clamp-2">{task.description}</p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-ink/50">
        <StatusBadge status={task.status} />
        {dueDate && <span className="font-mono">Due {dueDate}</span>}
        {task.createdBy?.name && <span>By {task.createdBy.name}</span>}
        {task.assignedTo?.length > 0 && (
          <span>
            {task.assignedTo.length} assignee{task.assignedTo.length > 1 ? "s" : ""}
          </span>
        )}
      </div>
    </Link>
  );
};

export default TaskCard;
