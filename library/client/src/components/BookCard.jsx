
import { Link } from "react-router-dom";

function BookCard({ book }) {
  return (
    <article className="book-card">
      <span className="book-genre">
        {book.genre?.name || "Uncategorized"}
      </span>

      <h3>{book.title}</h3>

      <p className="book-author">
        By {book.author}
      </p>

      <p>
        <strong>ISBN:</strong> {book.isbn}
      </p>

      <p>
        <strong>Total copies:</strong> {book.totalCopies}
      </p>

      <p>
        <strong>Status:</strong>{" "}
        {book.available ? "Available" : "Unavailable"}
      </p>

      <Link
        to={`/books/${book.id}`}
        className="details-link"
      >
        View Details
      </Link>
    </article>
  );
}

export default BookCard;
