import { useEffect, useState } from "react";
import api from "../api/axios";

const AssignUsersPanel = ({ task, canManage, onChanged }) => {
  const [allUsers, setAllUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!canManage) return;
    const fetchUsers = async () => {
      try {
        const res = await api.get("/users");
        setAllUsers(res.data.data.users || []);
      } catch (err) {
        // Non-critical for viewing assignees
      }
    };
    fetchUsers();
  }, [canManage]);

  const assignedIds = new Set((task.assignedTo || []).map((u) => u._id));
  const availableUsers = allUsers.filter((u) => !assignedIds.has(u._id));

  const handleAssign = async () => {
    if (!selectedUserId) return;
    setBusy(true);
    setError("");
    try {
      await api.post(`/tasks/${task._id}/assign`, { userIds: [selectedUserId] });
      setSelectedUserId("");
      onChanged();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to assign user.");
    } finally {
      setBusy(false);
    }
  };

  const handleRemove = async (userId) => {
    setBusy(true);
    setError("");
    try {
      await api.delete(`/tasks/${task._id}/assign/${userId}`);
      onChanged();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to remove user.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <h2 className="font-display text-sm font-semibold text-ink">Assignees</h2>

      {error && (
        <div className="mt-2 rounded-md bg-priority-highBg px-3 py-2 text-xs text-priority-high">
          {error}
        </div>
      )}

      <div className="mt-2 space-y-2">
        {(task.assignedTo || []).length === 0 ? (
          <p className="text-sm text-ink/40">No one assigned yet.</p>
        ) : (
          task.assignedTo.map((assignee) => (
            <div
              key={assignee._id}
              className="flex items-center justify-between rounded-md border border-line bg-paper px-3 py-2 text-sm"
            >
              <div>
                <span className="font-medium text-ink">{assignee.name}</span>
                <span className="ml-2 text-xs text-ink/40">{assignee.email}</span>
              </div>
              {canManage && (
                <button
                  onClick={() => handleRemove(assignee._id)}
                  disabled={busy}
                  className="text-xs font-medium text-priority-high hover:underline"
                >
                  Remove
                </button>
              )}
            </div>
          ))
        )}
      </div>

      {canManage && (
        <div className="mt-3 flex gap-2">
          <select
            className="input-field"
            value={selectedUserId}
            onChange={(e) => setSelectedUserId(e.target.value)}
          >
            <option value="">Select a person to assign...</option>
            {availableUsers.map((u) => (
              <option key={u._id} value={u._id}>
                {u.name} ({u.email})
              </option>
            ))}
          </select>
          <button
            onClick={handleAssign}
            disabled={busy || !selectedUserId}
            className="btn-secondary shrink-0"
          >
            Assign
          </button>
        </div>
      )}
    </div>
  );
};

export default AssignUsersPanel;
