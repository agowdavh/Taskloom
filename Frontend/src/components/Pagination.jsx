const Pagination = ({ page, limit, total, onPageChange }) => {
  const totalPages = Math.max(1, Math.ceil(total / limit));

  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-between border-t border-line pt-4 text-sm">
      <span className="text-ink/50">
        Page <span className="font-mono">{page}</span> of{" "}
        <span className="font-mono">{totalPages}</span> &middot;{" "}
        <span className="font-mono">{total}</span> total
      </span>
      <div className="flex gap-2">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="btn-secondary py-1.5 text-xs"
        >
          Previous
        </button>
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          className="btn-secondary py-1.5 text-xs"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
