import { useState } from "react";
import { useBooks } from "../hooks/useBooks";

export const BookList = () => {
  // UI State dictates the arguments passed to our data hook
  const [pageNum, setPageNum] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(5);
  const [sortByTitle, setSortByTitle] = useState<boolean>(false);

  // The hook does the heavy lifting
  const { books, totalCount, isLoading, error } = useBooks(
    pageNum,
    pageSize,
    sortByTitle,
  );

  // Calculate total pages safely
  const totalPages = Math.ceil(totalCount / pageSize);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPageNum(newPage);
    }
  };

  // Fail fast on loading or errors
  if (isLoading)
    return (
      <div className="container mt-5">
        <h3>Loading database...</h3>
      </div>
    );
  if (error)
    return (
      <div className="container mt-5 alert alert-danger">Error: {error}</div>
    );

  return (
    <div className="container mt-4 mb-5">
      {/* Controls Section */}
      <div className="d-flex flex-wrap justify-content-between align-items-end mb-3 gap-3">
        <div>
          <label className="form-label fw-bold mb-1">Results per page:</label>
          <select
            className="form-select w-auto"
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPageNum(1);
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={25}>25</option>
          </select>
        </div>

        <div>
          <button
            className={`btn ${sortByTitle ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => {
              setSortByTitle(!sortByTitle);
              setPageNum(1);
            }}
          >
            {sortByTitle ? "Unsort Title" : "Sort by Title A-Z"}
          </button>
        </div>

        <div className="fw-bold pb-2">Total Books: {totalCount}</div>
      </div>

      {/* Data Table */}
      <div className="table-responsive shadow-sm">
        <table className="table table-striped table-hover table-bordered mb-0">
          <thead className="table-dark">
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Publisher</th>
              <th>ISBN</th>
              <th>Classification</th>
              <th>Category</th>
              <th>Pages</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {books.length > 0 ? (
              books.map((book) => (
                <tr key={book.bookId}>
                  <td className="fw-bold">{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.publisher}</td>
                  <td>{book.isbn}</td>
                  <td>{book.classification}</td>
                  <td>{book.category}</td>
                  <td>{book.pageCount}</td>
                  <td>${book.price.toFixed(2)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="text-center py-4">
                  No books found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="d-flex justify-content-between align-items-center mt-3">
        <button
          className="btn btn-secondary"
          disabled={pageNum === 1}
          onClick={() => handlePageChange(pageNum - 1)}
        >
          &laquo; Previous
        </button>
        <span className="fw-bold">
          Page {pageNum} of {totalPages === 0 ? 1 : totalPages}
        </span>
        <button
          className="btn btn-secondary"
          disabled={pageNum >= totalPages || totalPages === 0}
          onClick={() => handlePageChange(pageNum + 1)}
        >
          Next &raquo;
        </button>
      </div>
    </div>
  );
};
