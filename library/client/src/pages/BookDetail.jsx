
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

function BookDetail() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchBook() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/books/${id}`);

        if (!response.ok) {
          throw new Error("Could not find this book.");
        }

        const result = await response.json();

        setBook(result);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    }

    fetchBook();
  }, [id]);

  if (loading) {
    return <p>Loading book details...</p>;
  }

  if (error) {
    return (
      <main className="detail-page">
        <p className="error-message">{error}</p>
        <Link to="/">Back to books</Link>
      </main>
    );
  }

  if (!book) {
    return <p>Book not found.</p>;
  }

  return (
    <main className="detail-page">
      <Link to="/" className="back-link">
        &larr; Back to books
      </Link>

      <article className="book-detail-card">
        <span className="book-genre">
          {book.genre?.name || "Uncategorized"}
        </span>

        <h1>{book.title}</h1>

        <p className="book-author">By {book.author}</p>

        <div className="book-information">
          <p><strong>ISBN:</strong> {book.isbn}</p>

          <p>
            <strong>Total copies:</strong> {book.totalCopies}
          </p>

          <p>
            <strong>Available:</strong>{" "}
            {book.available ? "Yes" : "No"}
          </p>

          <p>
            <strong>Published date:</strong>{" "}
            {book.publishedAt
              ? new Date(book.publishedAt).toLocaleDateString()
              : "Not provided"}
          </p>

          <p>
            <strong>Genre:</strong>{" "}
            {book.genre?.name || "Uncategorized"}
          </p>
        </div>

        <h3>Description</h3>

        <p>
          {book.description || "No description available."}
        </p>
      </article>
    </main>
  );
}

export default BookDetail;
