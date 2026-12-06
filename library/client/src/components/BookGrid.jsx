
import { useEffect, useState } from "react";
import BookCard from "./BookCard";

const API_URL = import.meta.env.VITE_API_URL;

function BookGrid({ searchTerm, genreId }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBooks() {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams();

        if (searchTerm) {
          params.append("search", searchTerm);
        }

        if (genreId) {
          params.append("genreId", genreId);
        }

        const queryString = params.toString();

        const url = queryString
          ? `${API_URL}/books?${queryString}`
          : `${API_URL}/books`;

        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch books.");
        }

        const result = await response.json();

        setBooks(result.data || []);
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
  }, [searchTerm, genreId]);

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
    <section className="book-grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </section>
  );
}

export default BookGrid;
