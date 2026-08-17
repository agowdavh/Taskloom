import { useEffect, useState } from "react";
import api from "../api/axios";

const actionLabels = {
  TASK_CREATED: "created the task",
  TASK_UPDATED: "updated task details",
  TASK_DELETED: "deleted the task",
  USER_ASSIGNED: "assigned a user",
  USER_REMOVED: "removed a user",
  STATUS_CHANGED: "changed the status",
  PRIORITY_CHANGED: "changed the priority",
  COMMENT_ADDED: "added a comment",
  COMMENT_DELETED: "deleted a comment"
};

const formatDateTime = (dateStr) =>
  new Date(dateStr).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });

const ActivityLog = ({ taskId }) => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActivities = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/tasks/${taskId}/activities`);
        setActivities(res.data.data.activities || []);
      } catch (err) {
        // Non-critical — fail silently, log kept minimal
      } finally {
        setLoading(false);
      }
    };
    fetchActivities();
  }, [taskId]);

  if (loading) {
    return <p className="text-sm text-ink/40">Loading activity...</p>;
  }

  if (activities.length === 0) {
    return <p className="text-sm text-ink/40">No activity recorded yet.</p>;
  }

  return (
    <ol className="space-y-3 border-l border-line pl-4">
      {activities.map((activity) => (
        <li key={activity._id} className="relative text-sm">
          <span className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-brand" />
          <p className="text-ink/80">
            <span className="font-medium text-ink">{activity.user?.name || "Someone"}</span>{" "}
            {actionLabels[activity.action] || activity.description}
          </p>
          <span className="font-mono text-xs text-ink/40">{formatDateTime(activity.createdAt)}</span>
        </li>
      ))}
    </ol>
  );
};

export default ActivityLog;
