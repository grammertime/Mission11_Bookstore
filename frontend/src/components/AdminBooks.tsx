import { useState, useEffect } from "react";
import type { Book, BookResponse } from "../types/Book"; // Adjust path if necessary

const API_URL =
  "https://bookstore-api-gfawson-b2duf7dfcscbh2g4.centralus-01.azurewebsites.net/api/books";

export default function AdminBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  // Fetch initial data
  const fetchBooks = async () => {
    try {
      // Fetching a large page size just for the admin table simplicity
      const response = await fetch(`${API_URL}?pageNum=1&pageSize=100`);
      const data: BookResponse = await response.json();
      setBooks(data.books);
    } catch (err) {
      console.error("Error fetching books:", err);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // DELETE
  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;

    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (response.ok) {
      setBooks(books.filter((b) => b.bookId !== id));
    } else {
      alert("Failed to delete book.");
    }
  };

  // CREATE OR UPDATE (Form Submit)
  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingBook) return;

    const isNew = editingBook.bookId === 0;
    const method = isNew ? "POST" : "PUT";
    const url = isNew ? API_URL : `${API_URL}/${editingBook.bookId}`;

    const response = await fetch(url, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingBook),
    });

    if (response.ok) {
      fetchBooks(); // Refresh the grid
      setEditingBook(null); // Close the form
    } else {
      alert("Failed to save book. Check console for details.");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Admin Console: Book Management</h2>
      <button
        className="btn btn-primary mb-3"
        onClick={() =>
          setEditingBook({
            bookId: 0,
            title: "",
            author: "",
            publisher: "",
            isbn: "",
            classification: "",
            category: "",
            pageCount: 0,
            price: 0,
          })
        }
      >
        + Add New Book
      </button>

      {editingBook && (
        <form onSubmit={handleSave} className="card p-3 mb-4 bg-light">
          <h4>{editingBook.bookId === 0 ? "New Book" : "Edit Book"}</h4>
          <div className="row g-2">
            <div className="col-md-6">
              <label>Title</label>
              <input
                required
                type="text"
                className="form-control"
                value={editingBook.title}
                onChange={(e) =>
                  setEditingBook({ ...editingBook, title: e.target.value })
                }
              />
            </div>
            <div className="col-md-6">
              <label>Author</label>
              <input
                required
                type="text"
                className="form-control"
                value={editingBook.author}
                onChange={(e) =>
                  setEditingBook({ ...editingBook, author: e.target.value })
                }
              />
            </div>
            <div className="col-md-4">
              <label>Publisher</label>
              <input
                required
                type="text"
                className="form-control"
                value={editingBook.publisher}
                onChange={(e) =>
                  setEditingBook({ ...editingBook, publisher: e.target.value })
                }
              />
            </div>
            <div className="col-md-4">
              <label>ISBN</label>
              <input
                required
                type="text"
                className="form-control"
                value={editingBook.isbn}
                onChange={(e) =>
                  setEditingBook({ ...editingBook, isbn: e.target.value })
                }
              />
            </div>
            <div className="col-md-4">
              <label>Category</label>
              <input
                required
                type="text"
                className="form-control"
                value={editingBook.category}
                onChange={(e) =>
                  setEditingBook({ ...editingBook, category: e.target.value })
                }
              />
            </div>
            <div className="col-md-4">
              <label>Classification</label>
              <input
                required
                type="text"
                className="form-control"
                value={editingBook.classification}
                onChange={(e) =>
                  setEditingBook({
                    ...editingBook,
                    classification: e.target.value,
                  })
                }
              />
            </div>
            <div className="col-md-4">
              <label>Page Count</label>
              <input
                required
                type="number"
                className="form-control"
                value={editingBook.pageCount}
                onChange={(e) =>
                  setEditingBook({
                    ...editingBook,
                    pageCount: parseInt(e.target.value) || 0,
                  })
                }
              />
            </div>
            <div className="col-md-4">
              <label>Price</label>
              <input
                required
                type="number"
                step="0.01"
                className="form-control"
                value={editingBook.price}
                onChange={(e) =>
                  setEditingBook({
                    ...editingBook,
                    price: parseFloat(e.target.value) || 0,
                  })
                }
              />
            </div>
          </div>
          <div className="mt-3">
            <button type="submit" className="btn btn-success me-2">
              Save
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setEditingBook(null)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <table className="table table-striped table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Category</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b.bookId}>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.category}</td>
              <td>${b.price.toFixed(2)}</td>
              <td>
                <button
                  className="btn btn-sm btn-warning me-2"
                  onClick={() => setEditingBook(b)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(b.bookId)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
