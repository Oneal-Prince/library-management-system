import BookGrid from "../components/BookGrid";
import { useState } from "react";
import SearchBar from "../components/SearchBar";
function HomePage() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
  <main className="home-page">
      <h1>Library Management System </h1>
      <p>Welcome to our book catalog.</p>
      <SearchBar onSearch={setSearchTerm} />
      <BookGrid searchTerm={searchTerm}  genreId="" />
  </main>

    
  );
}

export default HomePage;
