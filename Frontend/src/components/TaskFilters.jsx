const TaskFilters = ({ filters, onChange }) => {
  const handleChange = (field) => (e) => {
    onChange({ ...filters, [field]: e.target.value, page: 1 });
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <select
        value={filters.status || ""}
        onChange={handleChange("status")}
        className="input-field w-auto"
      >
        <option value="">All statuses</option>
        <option value="TODO">To do</option>
        <option value="IN_PROGRESS">In progress</option>
        <option value="COMPLETED">Completed</option>
      </select>

      <select
        value={filters.priority || ""}
        onChange={handleChange("priority")}
        className="input-field w-auto"
      >
        <option value="">All priorities</option>
        <option value="LOW">Low</option>
        <option value="MEDIUM">Medium</option>
        <option value="HIGH">High</option>
      </select>

      {(filters.status || filters.priority) && (
        <button
          onClick={() => onChange({ ...filters, status: "", priority: "", page: 1 })}
          className="text-xs font-medium text-ink/50 hover:text-ink"
        >
          Clear filters
        </button>
      )}
    </div>
  );
};

export default TaskFilters;
