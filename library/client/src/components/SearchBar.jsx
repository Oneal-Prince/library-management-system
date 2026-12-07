
import { useEffect, useState } from "react";

function SearchBar({ onSearch }) {
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(searchValue.trim());
    }, 500);

    // Cancel the previous timer when the user types again.
    return () => {
      clearTimeout(timer);
    };
  }, [searchValue, onSearch]);

  return (
    <div className="search-container">
      <input
        type="text"
        value={searchValue}
        onChange={(event) => setSearchValue(event.target.value)}
        placeholder="Search books by title or author..."
        className="search-input"
      />
    </div>
  );
}

export default SearchBar;
