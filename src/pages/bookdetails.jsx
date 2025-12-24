import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/authContext";
import { Heart } from "lucide-react";
import axios from "axios"; 

const BookDetails = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [favorite, setFavorite] = useState(false);

  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) {
      setError("Invalid book ID");
      setLoading(false);
      return;
    }

    const fetchBook = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/books/${id}`);
        setBook(data);
      } catch (err) {
        setError(err.response?.data?.message || err.message || "Book not found");
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  const handleAddToCart = () => {
    if (!user) {
      alert("Please login first ");
      navigate("/login");
      return;
    }
    addToCart(book);
    alert("Book added to cart");
  };

  const toggleFavorite = () => {
    if (!user) {
      alert("Login to add favorites ");
      navigate("/login");
      return;
    }
    setFavorite(!favorite);
  };

  if (loading) return <p className="text-center mt-20 text-lg">Loading...</p>;
  if (error) return <p className="text-center mt-20 text-red-500 text-lg">{error}</p>;
  if (!book) return <p className="text-center mt-20">Book not found</p>;

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-br from-indigo-50 via-white to-indigo-100 py-24 px-4 ">
      
      <div className="max-w-6xl w-full bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-12 grid md:grid-cols-2 gap-12 items-start animate-fadeIn">
        
        <div className="relative overflow-hidden rounded-2xl shadow-lg group">
          <img
            src={book.image ? `http://localhost:5000${book.image}` : "/placeholder.png"}
            alt={book.title}
            className="w-full h-[420px] object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105"
          />
          
          <button
            onClick={toggleFavorite}
            className="absolute top-4 right-4 bg-white p-3 rounded-full shadow hover:scale-110 transition-transform"
          >
            <Heart
              size={24}
              className={favorite ? "fill-red-500 text-red-500" : "text-gray-400"}
            />
          </button>
        </div>

        <div className="flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <h1 className="text-5xl font-extrabold text-gray-800 transition-all hover:text-indigo-600 cursor-default">
              {book.title}
            </h1>
            <h4 className="text-gray-500 text-lg mb-2">
               By <span className="font-bold text-gray-800">{book.author}</span>
            </h4>

            <p className="text-3xl font-bold text-indigo-600 mt-2">
              Price: ${Number(book.price).toLocaleString()}
            </p>

            <div className="flex gap-2 mt-3">
              <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                Bestseller
              </span>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                New Arrival
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4 md:flex-row">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white py-4 rounded-xl text-lg font-semibold hover:brightness-110 transition-all shadow-lg"
            >
              Add to Cart
            </button>
            <button
              onClick={toggleFavorite}
              className={`flex items-center justify-center gap-2 p-4 rounded-xl border-2 font-semibold transition-all ${
                favorite ? "bg-red-500 text-white border-red-500" : "bg-white text-gray-700 border-gray-300 hover:bg-red-500 hover:text-white"
              }`}
            >
              {favorite ? "Favorited ❤️" : "Add to Favorites"}
            </button>
          </div>

          <div className="mt-8 flex justify-center md:justify-start">
            <Link
              to="/books"
              className="group inline-flex items-center gap-2 px-8 py-3
                         rounded-full border border-indigo-200 bg-white
                         text-indigo-600 font-medium shadow-sm
                         hover:bg-indigo-600 hover:text-white hover:shadow-lg
                         transition-all duration-300"
            >
              <span className="transition-transform group-hover:-translate-x-1">
                ←
              </span>
              Back to Books
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-5xl w-full mt-20 bg-gray-50 p-8 rounded-3xl shadow-lg border-l-4 border-indigo-600 relative animate-fadeIn">
        <span className="absolute -top-4 left-8 bg-indigo-600 text-white text-sm px-3 py-1 rounded-full shadow">
          Description
        </span>
        <p className="text-gray-700 leading-relaxed mt-2 max-h-64 overflow-y-auto scrollbar-thin scrollbar-thumb-indigo-300 scrollbar-track-gray-100">
          {book.description}
        </p>
      </div>
    </div>
  );
};

export default BookDetails;
