
import {
  createContext,
  useContext,
  useEffect,
  useReducer,
} from "react";

const ReadingListContext = createContext(null);

const STORAGE_KEY = "readingList";

// Restore saved books when the application starts.
function getInitialState() {
  try {
    const savedList = localStorage.getItem(STORAGE_KEY);

    return savedList ? JSON.parse(savedList) : [];
  } catch (error) {
    console.error("Could not restore reading list:", error);
    return [];
  }
}

// Handle reading list actions.
function readingListReducer(state, action) {
  switch (action.type) {
    case "ADD_BOOK": {
      const bookExists = state.some(
        (book) => book.id === action.payload.id
      );

      if (bookExists) return state;

      return [...state, action.payload];
    }

    case "REMOVE_BOOK":
      return state.filter(
        (book) => book.id !== action.payload
      );

    case "CLEAR_LIST":
      return [];

    default:
      return state;
  }
}

export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    [],
    getInitialState
  );

  // Save changes to localStorage.
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(readingList)
    );
  }, [readingList]);

  function addBook(book) {
    dispatch({ type: "ADD_BOOK", payload: book });
  }

  function removeBook(bookId) {
    dispatch({ type: "REMOVE_BOOK", payload: bookId });
  }

  function clearList() {
    dispatch({ type: "CLEAR_LIST" });
  }

  return (
    <ReadingListContext.Provider
      value={{
        readingList,
        count: readingList.length,
        addBook,
        removeBook,
        clearList,
      }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  const context = useContext(ReadingListContext);

  if (!context) {
    throw new Error(
      "useReadingList must be used inside ReadingListProvider"
    );
  }

  return context;
}
