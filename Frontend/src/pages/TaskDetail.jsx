import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { PriorityBadge, StatusBadge } from "../components/Badges";
import CommentSection from "../components/CommentSection";
import ActivityLog from "../components/ActivityLog";
import AssignUsersPanel from "../components/AssignUsersPanel";

const TaskDetail = () => {
  const { taskId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const fetchTask = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get(`/tasks/${taskId}`);
      setTask(res.data.data.task);
    } catch (err) {
      setError(err.response?.data?.message || "Task not found.");
    } finally {
      setLoading(false);
    }
  }, [taskId]);

  useEffect(() => {
    fetchTask();
  }, [fetchTask]);

  if (loading) {
    return <div className="mx-auto max-w-4xl px-6 py-16 text-center text-sm text-ink/40">Loading task...</div>;
  }

  if (error || !task) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-16 text-center">
        <p className="text-sm text-priority-high">{error || "Task not found."}</p>
        <button onClick={() => navigate("/")} className="btn-secondary mt-4">
          Back to dashboard
        </button>
      </div>
    );
  }

  const isAdmin = user.role === "ADMIN";
  const isCreatorManager = user.role === "MANAGER" && task.createdBy?._id === user.id;
  const isAssignedMember =
    user.role === "MEMBER" && task.assignedTo?.some((a) => a._id === user.id);
  const canEdit = isAdmin || isCreatorManager || isAssignedMember;
  const canDelete = isAdmin || isCreatorManager;
  const canManageAssignment = isAdmin || isCreatorManager;

  const startEdit = () => {
    setEditForm({
      title: task.title,
      description: task.description || "",
      status: task.status,
      priority: task.priority,
      dueOn: task.dueOn ? task.dueOn.slice(0, 10) : ""
    });
    setEditing(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload = { ...editForm };
      if (!payload.dueOn) delete payload.dueOn;
      const res = await api.put(`/tasks/${taskId}`, payload);
      setTask(res.data.data.task);
      setEditing(false);
    } catch (err) {
      const apiErrors = err.response?.data?.errors;
      setError(apiErrors ? apiErrors.join(", ") : err.response?.data?.message || "Failed to update task.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this task? This can't be undone.")) return;
    setDeleting(true);
    try {
      await api.delete(`/tasks/${taskId}`);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete task.");
      setDeleting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-8">
      <button onClick={() => navigate(-1)} className="mb-4 text-sm font-medium text-ink/50 hover:text-ink">
        &larr; Back
      </button>

      {error && (
        <div className="mb-4 rounded-md bg-priority-highBg px-3 py-2 text-sm text-priority-high">
          {error}
        </div>
      )}

      <div className="card p-6">
        {editing ? (
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-ink/60">Title</label>
              <input
                type="text"
                required
                minLength={10}
                maxLength={100}
                className="input-field"
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-ink/60">Description</label>
              <textarea
                rows={4}
                maxLength={1000}
                className="input-field resize-none"
                value={editForm.description}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-ink/60">Priority</label>
                <select
                  className="input-field"
                  value={editForm.priority}
                  onChange={(e) => setEditForm({ ...editForm, priority: e.target.value })}
                >
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink/60">Status</label>
                <select
                  className="input-field"
                  value={editForm.status}
                  onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                >
                  <option value="TODO">To do</option>
                  <option value="IN_PROGRESS">In progress</option>
                  <option value="COMPLETED">Completed</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-ink/60">Due date</label>
              <input
                type="date"
                className="input-field"
                value={editForm.dueOn}
                onChange={(e) => setEditForm({ ...editForm, dueOn: e.target.value })}
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button type="submit" disabled={saving} className="btn-primary">
                {saving ? "Saving..." : "Save changes"}
              </button>
              <button type="button" onClick={() => setEditing(false)} className="btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="flex items-start justify-between gap-4">
              <h1 className="font-display text-xl font-bold text-ink">{task.title}</h1>
              <div className="flex shrink-0 gap-2">
                {canEdit && (
                  <button onClick={startEdit} className="btn-secondary py-1.5 text-xs">
                    Edit
                  </button>
                )}
                {canDelete && (
                  <button onClick={handleDelete} disabled={deleting} className="btn-danger">
                    {deleting ? "Deleting..." : "Delete"}
                  </button>
                )}
              </div>
            </div>

            {task.description && <p className="mt-3 text-sm text-ink/70">{task.description}</p>}

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <StatusBadge status={task.status} />
              <PriorityBadge priority={task.priority} />
              {task.dueOn && (
                <span className="font-mono text-xs text-ink/50">
                  Due {new Date(task.dueOn).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </span>
              )}
              <span className="text-xs text-ink/40">Created by {task.createdBy?.name}</span>
            </div>
          </>
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="card p-5 md:col-span-1">
          <AssignUsersPanel task={task} canManage={canManageAssignment} onChanged={fetchTask} />
        </div>

        <div className="card p-5 md:col-span-2">
          <CommentSection taskId={taskId} />
        </div>
      </div>

      <div className="card mt-6 p-5">
        <h2 className="mb-3 font-display text-sm font-semibold text-ink">Activity</h2>
        <ActivityLog taskId={taskId} />
      </div>
    </div>
  );
};

export default TaskDetail;
