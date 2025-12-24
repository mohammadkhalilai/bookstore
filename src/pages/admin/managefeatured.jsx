import { useEffect, useState } from "react";
import { FaStar, FaInfoCircle } from "react-icons/fa";
import { motion } from "framer-motion";
import axios from "axios";

const ManageFeatured = ({ onUpdateFeatured }) => {
  const [books, setBooks] = useState([]);
  const [featuredSelection, setFeaturedSelection] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

 
  useEffect(() => {
    const fetchData = async () => {
      try {
        // All books
        const resBooks = await axios.get("http://localhost:5000/books", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setBooks(Array.isArray(resBooks.data) ? resBooks.data : []);

        // Featured books
        const resFeatured = await axios.get("http://localhost:5000/books/featured", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setFeaturedSelection(
          Array.isArray(resFeatured.data)
            ? resFeatured.data.map((b) => b.book_id)
            : []
        );
      } catch (err) {
        console.error("Axios fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token]);

  const toggleFeatured = (bookId) => {
    setFeaturedSelection((prev) => {
      if (prev.includes(bookId)) return prev.filter((id) => id !== bookId);

      if (prev.length >= 4) {
        alert("You can select only 4 featured books");
        return prev;
      }

      return [...prev, bookId]; 
    });
  };

  
  const saveFeatured = async () => {
    if (featuredSelection.length === 0) {
      alert("Select at least one book");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/books/featured",
        { featuredBooks: featuredSelection },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("✅ Featured books updated successfully");

      if (onUpdateFeatured) onUpdateFeatured();
    } catch (err) {
      console.error("Axios save error:", err);
      alert(err.response?.data?.error || "Failed to save featured books");
    }
  };

  if (loading) return <div className="p-8 text-white">Loading...</div>;

  return (
    <div className="p-8 min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-white rounded-3xl shadow-2xl">
      <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
        <FaStar className="text-yellow-400" />
        Manage Featured Books
      </h2>

      <p className="text-gray-300 mb-2">
        Selected {featuredSelection.length} of 4 books
      </p>

      <p className="text-gray-300 mb-6 flex items-center gap-2">
        <FaInfoCircle className="text-yellow-400" />
        Select up to <strong>4 books</strong> to display on the Home page.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {books.map((book) => {
          const isSelected = featuredSelection.includes(book.book_id);

          return (
            <motion.div
              key={book.book_id}
              onClick={() => toggleFeatured(book.book_id)}
              whileHover={{ scale: 1.05 }}
              className={`cursor-pointer rounded-2xl overflow-hidden border-2 transition-all ${
                isSelected
                  ? "border-yellow-400 bg-gray-800 shadow-xl"
                  : "border-gray-700 bg-gray-900 hover:border-gray-500"
              }`}
            >
              <img
                src={book.image ? `http://localhost:5000${book.image}` : "/placeholder.png"}
                alt={book.title}
                className="w-full h-44 object-cover"
              />
              <div className="p-4">
                <h3 className="font-bold text-lg">{book.title}</h3>
                <p className="text-gray-400">{book.author}</p>
                {isSelected && (
                  <span className="inline-flex items-center gap-1 mt-2 text-yellow-400 font-semibold">
                    <FaStar /> Featured
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

    
      <button
        onClick={saveFeatured}
        className="mt-8 px-8 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 font-bold rounded-xl hover:scale-105 transition-transform shadow-lg"
      >
        💾 Save Featured Section
      </button>
    </div>
  );
};

export default ManageFeatured;
