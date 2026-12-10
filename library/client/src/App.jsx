
import { Routes, Route } from "react-router-dom";
import { ReadingListProvider } from "./context/ReadingListContext";

import HomePage from "./pages/HomePage";
import BookDetail from "./pages/BookDetail";

function App() {
  return (
    <ReadingListProvider>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/books/:id" element={<BookDetail />} />
      </Routes>
    </ReadingListProvider>
  );
}

export default App;
