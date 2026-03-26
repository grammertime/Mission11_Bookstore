import { useState } from "react";
import { useBooks } from "../hooks/useBooks";
import { useCart } from "../context/CartContext";

interface BookListProps {
  onOpenCart: () => void;
}

export const BookList = ({ onOpenCart }: BookListProps) => {
  const [category, setCategory] = useState<string>("");
  const [pageNum, setPageNum] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(5);
  const [sortByTitle, setSortByTitle] = useState<boolean>(false);

  // Consume our API hook with the new category parameter
  const { books, totalCount, categories, isLoading, error } = useBooks(
    category,
    pageNum,
    pageSize,
    sortByTitle,
  );

  // Consume our global Cart state
  const { addToCart, itemCount } = useCart();

  const totalPages = Math.ceil(totalCount / pageSize);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPageNum(newPage);
    }
  };

  const handleCategoryChange = (newCategory: string) => {
    setCategory(newCategory);
    setPageNum(1); // Always reset to page 1 when filtering
  };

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
      {/* Top Controls & Cart Summary */}
      <div className="d-flex flex-wrap justify-content-between align-items-end mb-4 gap-3 border-bottom pb-3">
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

        <div className="d-flex align-items-center gap-3">
          <span className="fw-bold">Total Books: {totalCount}</span>
          {/* New Bootstrap Feature #1: Positioning + Badge */}
          <button
            className="btn btn-warning position-relative fw-bold"
            onClick={onOpenCart}
          >
            Cart
            {itemCount > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Bootstrap Grid Layout */}
      <div className="row">
        {/* Sidebar: Categories */}
        <div className="col-md-3 mb-4">
          <div className="card shadow-sm">
            <div className="card-header bg-dark text-white fw-bold">
              Categories
            </div>
            <ul className="list-group list-group-flush">
              <li
                className={`list-group-item list-group-item-action ${category === "" ? "active" : ""}`}
                onClick={() => handleCategoryChange("")}
                style={{ cursor: "pointer" }}
              >
                All Books
              </li>
              {categories.map((cat) => (
                <li
                  key={cat}
                  className={`list-group-item list-group-item-action ${category === cat ? "active" : ""}`}
                  onClick={() => handleCategoryChange(cat)}
                  style={{ cursor: "pointer" }}
                >
                  {cat}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Main Content: Books Grid */}
        <div className="col-md-9">
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 mb-4">
            {books.length > 0 ? (
              books.map((book) => (
                <div className="col" key={book.bookId}>
                  {/* New Bootstrap Feature #2: Cards with h-100 for equal height */}
                  <div className="card h-100 shadow-sm border-secondary">
                    <div className="card-body">
                      <h5
                        className="card-title fw-bold text-truncate"
                        title={book.title}
                      >
                        {book.title}
                      </h5>
                      <h6 className="card-subtitle mb-2 text-muted">
                        {book.author}
                      </h6>
                      <hr />
                      <p className="card-text mb-1">
                        <small>
                          <strong>Publisher:</strong> {book.publisher}
                        </small>
                      </p>
                      <p className="card-text mb-1">
                        <small>
                          <strong>Category:</strong> {book.category}
                        </small>
                      </p>
                      <p className="card-text mb-1">
                        <small>
                          <strong>Pages:</strong> {book.pageCount}
                        </small>
                      </p>
                      <h5 className="mt-3 text-success fw-bold">
                        ${book.price.toFixed(2)}
                      </h5>
                    </div>
                    <div className="card-footer bg-transparent border-top-0 pb-3">
                      <button
                        className="btn btn-primary w-100 fw-bold"
                        onClick={() => addToCart(book)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center py-5">
                <h4>No books found in this category.</h4>
              </div>
            )}
          </div>

          {/* Pagination Controls */}
          <div className="d-flex justify-content-between align-items-center p-3 bg-light rounded border shadow-sm">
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
      </div>
    </div>
  );
};
