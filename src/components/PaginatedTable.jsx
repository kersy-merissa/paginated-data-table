export default function PaginatedTable({ items, status, error, onRetry }) {
  if (status === "loading") {
    return (
      <div className="flex justify-center items-center min-h-[40vh]">
        <p className="animate-pulse text-xl font-semibold text-blue-600">Loading products...</p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[40vh] text-center p-4" aria-live="polite">
        <p className="text-red-600 text-lg font-medium mb-4">Error: {error}</p>
        <button
          onClick={onRetry}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
        >
          Retry Request
        </button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-16 text-gray-500 bg-white rounded-xl border">
        No products found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow-sm border">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="p-3">ID</th>
            <th className="p-3">Title</th>
            <th className="p-3">Category</th>
            <th className="p-3">Price</th>
            <th className="p-3">Rating</th>
            <th className="p-3">Stock</th>
          </tr>
        </thead>
        <tbody>
          {items.map(({ id, title, category, price, rating, stock }) => (
            <tr key={id} className="border-b hover:bg-gray-50">
              <td className="p-3 text-gray-500">{id}</td>
              <td className="p-3 font-medium">{title}</td>
              <td className="p-3">{category}</td>
              <td className="p-3 text-green-600 font-semibold">${price}</td>
              <td className="p-3">{rating}</td>
              <td className="p-3">{stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}