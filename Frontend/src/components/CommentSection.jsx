import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const formatDateTime = (dateStr) =>
  new Date(dateStr).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });

const CommentSection = ({ taskId }) => {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newMessage, setNewMessage] = useState("");
  const [posting, setPosting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [error, setError] = useState("");

  const fetchComments = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/tasks/${taskId}/comments`);
      setComments(res.data.data.comments || []);
    } catch (err) {
      setError("Failed to load comments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [taskId]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    setPosting(true);
    try {
      await api.post(`/tasks/${taskId}/comments`, { message: newMessage.trim() });
      setNewMessage("");
      fetchComments();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add comment.");
    } finally {
      setPosting(false);
    }
  };

  const startEdit = (comment) => {
    setEditingId(comment._id);
    setEditText(comment.message);
  };

  const saveEdit = async (commentId) => {
    if (!editText.trim()) return;
    try {
      await api.put(`/comments/${commentId}`, { message: editText.trim() });
      setEditingId(null);
      fetchComments();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update comment.");
    }
  };

  const handleDelete = async (commentId) => {
    try {
      await api.delete(`/comments/${commentId}`);
      fetchComments();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete comment.");
    }
  };

  return (
    <div>
      <h2 className="font-display text-sm font-semibold text-ink">
        Comments {comments.length > 0 && <span className="text-ink/40">({comments.length})</span>}
      </h2>

      {error && (
        <div className="mt-2 rounded-md bg-priority-highBg px-3 py-2 text-xs text-priority-high">
          {error}
        </div>
      )}

      <form onSubmit={handleAdd} className="mt-3 flex gap-2">
        <input
          type="text"
          className="input-field"
          placeholder="Add a comment..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          maxLength={1000}
        />
        <button type="submit" disabled={posting || !newMessage.trim()} className="btn-primary shrink-0">
          Post
        </button>
      </form>

      <div className="mt-4 space-y-3">
        {loading ? (
          <p className="text-sm text-ink/40">Loading comments...</p>
        ) : comments.length === 0 ? (
          <p className="text-sm text-ink/40">No comments yet.</p>
        ) : (
          comments.map((comment) => {
            const isOwner = comment.user?._id === user?.id;
            const isEditing = editingId === comment._id;

            return (
              <div key={comment._id} className="rounded-md border border-line bg-paper p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-medium text-ink">{comment.user?.name || "Unknown"}</span>
                    <span className="font-mono text-ink/40">{formatDateTime(comment.createdAt)}</span>
                  </div>
                  {isOwner && !isEditing && (
                    <div className="flex gap-2 text-xs">
                      <button onClick={() => startEdit(comment)} className="text-brand hover:underline">
                        Edit
                      </button>
                      <button onClick={() => handleDelete(comment._id)} className="text-priority-high hover:underline">
                        Delete
                      </button>
                    </div>
                  )}
                </div>

                {isEditing ? (
                  <div className="mt-2 flex gap-2">
                    <input
                      type="text"
                      className="input-field"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      maxLength={1000}
                    />
                    <button onClick={() => saveEdit(comment._id)} className="btn-primary shrink-0 py-1.5 text-xs">
                      Save
                    </button>
                    <button onClick={() => setEditingId(null)} className="btn-secondary shrink-0 py-1.5 text-xs">
                      Cancel
                    </button>
                  </div>
                ) : (
                  <p className="mt-1.5 text-sm text-ink/80">{comment.message}</p>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default CommentSection;
