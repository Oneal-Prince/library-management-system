
import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

function GenreFilter({ genreId, onGenreChange }) {
  const [genres, setGenres] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchGenres() {
      try {
        const response = await fetch(`${API_URL}/genres`);

        if (!response.ok) {
          throw new Error("Failed to load genres.");
        }

        const result = await response.json();

        // Support either a direct array or an object containing data.
        setGenres(Array.isArray(result) ? result : result.data || []);
      } catch (err) {
        setError(err.message || "Could not load genres.");
      }
    }

    fetchGenres();
  }, []);

  return (
    <div className="genre-filter">
      <label htmlFor="genre-select">Filter by genre:</label>

      <select
        id="genre-select"
        value={genreId}
        onChange={(event) => onGenreChange(event.target.value)}
      >
        <option value="">All Genres</option>

        {genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>

      {error && <p className="error-message">{error}</p>}
    </div>
  );
}

export default GenreFilter;
