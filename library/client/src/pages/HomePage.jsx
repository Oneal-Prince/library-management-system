import BookGrid from "../components/BookGrid";
import GenreFilter from "../components/GenreFilter";
import { useState } from "react";
import SearchBar from "../components/SearchBar";
function HomePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [genreId, setGenreId] = useState("");
  return (
  <main className="home-page">
      <h1>Library Management System </h1>
      <p>Welcome to our book catalog.</p>
      <SearchBar onSearch={setSearchTerm} />
      <GenreFilter genreId={genreId} onGenreChange={setGenreId} />  

      <BookGrid searchTerm={searchTerm}  genreId={genreId} />
      
  </main>

    
  );
}

export default HomePage;
