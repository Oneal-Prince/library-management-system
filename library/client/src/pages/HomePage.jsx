import BookGrid from "../components/BookGrid";
function HomePage() {
  return (
  <main className="home-page">
      <h1>Library Management System </h1>
      <p>Welcome to our book catalog.</p>
      <BookGrid searchTerm="" genreId="" />  

  </main>

    
  );
}

export default HomePage;
