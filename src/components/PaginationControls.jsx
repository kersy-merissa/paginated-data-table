function getPageNumbers(page, totalPages) {
  const maxButtons = 5;
  let start = Math.max(1, page - 2);
  const end = Math.min(totalPages, start + maxButtons - 1);
  start = Math.max(1, end - maxButtons + 1);
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

export default function PaginationControls({
  page,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange,
}) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const first = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const last = Math.min(page * pageSize, total);

  const buttonBase = "px-3 py-1 rounded border";
  const disabledStyle = "disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-4">
      <p className="text-sm text-gray-600">
        Showing {first}–{last} of {total} · Page {page} of {totalPages}
      </p>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className={`${buttonBase} bg-white hover:bg-gray-100 ${disabledStyle}`}
        >
          Previous
        </button>

        {getPageNumbers(page, totalPages).map((n) => (
          <button
            key={n}
            onClick={() => onPageChange(n)}
            aria-current={n === page ? "page" : undefined}
            className={`${buttonBase} ${
              n === page ? "bg-blue-600 text-white" : "bg-white hover:bg-gray-100"
            }`}
          >
            {n}
          </button>
        ))}

        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          className={`${buttonBase} bg-white hover:bg-gray-100 ${disabledStyle}`}
        >
          Next
        </button>
      </div>

      <label className="text-sm text-gray-600">
        Rows per page:
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="border rounded p-1 ml-1 bg-white"
        >
          {[5, 10, 20].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}