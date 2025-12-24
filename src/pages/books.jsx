
import { useEffect, useState } from "react";
import axios from "axios";
import BookCard from "../components/bookCard";
import { Search } from "react-feather";
import { useAuth } from "../context/authContext";

const Books = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const { user } = useAuth(); // Logged-in user

  // Load books from backend
  useEffect(() => {
    const loadBooks = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/books");
        setBooks(data);
      } catch (err) {
        console.error("Failed to fetch books:", err);
      }
    };

    loadBooks();
    const interval = setInterval(loadBooks, 5000); // auto refresh
    return () => clearInterval(interval);
  }, []);

  // Filter books by search
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  if (books.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <h1 className="text-3xl font-semibold text-center">
          No books available at the moment
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-200 pt-32 px-6 md:px-12 pb-32">
      {/* Header & Search */}
      <div className="max-w-7xl mx-auto mb-10 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-800">
          Explore Our Collection
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto mb-6 text-lg">
          Discover books from various genres, handpicked just for you.
        </p>

        {/* Search Bar */}
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search by title or author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-full shadow border focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          />
        </div>
      </div>

      {/* Book Grid */}
      <div className="max-w-7xl mx-auto">
        {filteredBooks.length === 0 ? (
          <p className="text-center text-gray-500 text-lg italic">
            No books match your search.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
            {filteredBooks.map((book) => {
              const fullImage = book.image.startsWith("http")
                ? book.image
                : `http://localhost:5000${book.image}`;

              return (
                <BookCard
                  key={book.book_id}
                  id={book.book_id}
                  title={book.title}
                  author={book.author}
                  price={book.price}
                  image={fullImage}
                  user={user}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Books;
