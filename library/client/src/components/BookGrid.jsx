
import { useEffect, useState } from "react";
import BookCard from "./BookCard";

const API_URL = import.meta.env.VITE_API_URL;

function BookGrid({ searchTerm, genreId }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 1,
  });

  // Return to page 1 whenever search or genre changes.
  useEffect(() => {
    setPage(1);
  }, [searchTerm, genreId]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBooks() {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams();

        params.append("page", page);
        params.append("limit", 10);

        if (searchTerm) {
          params.append("search", searchTerm);
        }

        if (genreId) {
          params.append("genreId", genreId);
        }

        const response = await fetch(
          `${API_URL}/books?${params.toString()}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch books.");
        }

        const result = await response.json();

        setBooks(result.data || []);

        setPagination(
          result.pagination || {
            total: 0,
            page: 1,
            limit: 10,
            totalPages: 1,
          }
        );
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBooks();

    return () => {
      controller.abort();
    };
  }, [searchTerm, genreId, page]);

  if (loading) {
    return <p>Loading books...</p>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  if (books.length === 0) {
    return <p>No books found.</p>;
  }

  return (
    <>
      <section className="book-grid">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </section>

      <div className="pagination">
        <button
          onClick={() => setPage((currentPage) => currentPage - 1)}
          disabled={page <= 1}
        >
          Previous
        </button>

        <span>
          Page {pagination.page} of {pagination.totalPages}
          {" "}({pagination.total} books)
        </span>

        <button
          onClick={() => setPage((currentPage) => currentPage + 1)}
          disabled={page >= pagination.totalPages}
        >
          Next
        </button>
      </div>
    </>
  );
}

export default BookGrid;
