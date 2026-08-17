import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import TaskCard from "../components/TaskCard";
import TaskFilters from "../components/TaskFilters";
import Pagination from "../components/Pagination";

const TABS = [
  { key: "my-tasks", label: "Assigned to me", endpoint: "/tasks/my-tasks" },
  { key: "created", label: "Created by me", endpoint: "/tasks/created" }
];

const Dashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("my-tasks");
  const [tasks, setTasks] = useState([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, limit: 10 });
  const [filters, setFilters] = useState({ status: "", priority: "", page: 1, limit: 10 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const canCreate = user?.role === "ADMIN" || user?.role === "MANAGER";

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    const tab = TABS.find((t) => t.key === activeTab);
    try {
      const params = {};
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      params.page = filters.page;
      params.limit = filters.limit;

      const res = await api.get(tab.endpoint, { params });
      const { tasks: fetchedTasks, total, page, limit } = res.data.data;
      setTasks(fetchedTasks || []);
      setMeta({ total: total || 0, page: page || 1, limit: limit || 10 });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load tasks.");
    } finally {
      setLoading(false);
    }
  }, [activeTab, filters]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleTabChange = (key) => {
    setActiveTab(key);
    setFilters((f) => ({ ...f, page: 1 }));
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">Dashboard</h1>
          <p className="mt-1 text-sm text-ink/60">
            Welcome back, {user?.name?.split(" ")[0]}.
          </p>
        </div>
        {canCreate && (
          <Link to="/tasks/new" className="btn-primary">
            + New task
          </Link>
        )}
      </div>

      <div className="mb-6 flex items-center gap-1 border-b border-line">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => handleTabChange(tab.key)}
            className={`border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? "border-brand text-brand"
                : "border-transparent text-ink/50 hover:text-ink"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mb-5">
        <TaskFilters filters={filters} onChange={setFilters} />
      </div>

      {error && (
        <div className="mb-4 rounded-md bg-priority-highBg px-3 py-2 text-sm text-priority-high">
          {error}
        </div>
      )}

      {loading ? (
        <div className="py-16 text-center text-sm text-ink/40">Loading tasks...</div>
      ) : tasks.length === 0 ? (
        <div className="card py-16 text-center">
          <p className="text-sm text-ink/50">
            {activeTab === "my-tasks"
              ? "No tasks assigned to you yet."
              : "You haven't created any tasks yet."}
          </p>
          {canCreate && activeTab === "created" && (
            <Link to="/tasks/new" className="mt-3 inline-block text-sm font-medium text-brand hover:underline">
              Create your first task
            </Link>
          )}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {tasks.map((task) => (
              <TaskCard key={task._id} task={task} />
            ))}
          </div>

          <div className="mt-6">
            <Pagination
              page={meta.page}
              limit={meta.limit}
              total={meta.total}
              onPageChange={(page) => setFilters((f) => ({ ...f, page }))}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
