import { useEffect, useState } from "react";
import { getProductsPage } from "./api.js";
import PaginatedTable from "./components/PaginatedTable.jsx";
import PaginationControls from "./components/PaginationControls.jsx";

export default function App() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");

    getProductsPage(page, pageSize)
      .then((data) => {
        if (cancelled) return;
        setItems(data.products);
        setTotal(data.total);
        setStatus("success");
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message);
        setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [page, pageSize, retryCount]);

  function handlePageSizeChange(size) {
    setPageSize(size);
    setPage(1);
  }

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8">
      <header className="mb-6">
        <h1 className="text-3xl font-extrabold text-gray-800">Paginated Data Table</h1>
        <p className="text-gray-500 mt-1">Products from DummyJSON, loaded one page at a time</p>
      </header>

      <PaginatedTable
        items={items}
        status={status}
        error={error}
        onRetry={() => setRetryCount((c) => c + 1)}
      />

      {status === "success" && (
        <PaginationControls
          page={page}
          pageSize={pageSize}
          total={total}
          onPageChange={setPage}
          onPageSizeChange={handlePageSizeChange}
        />
      )}
    </div>
  );
}