

import { useNavigate } from "react-router-dom";
import { FaHeart, FaCartPlus } from "react-icons/fa";
import { useState } from "react";
import { useCart } from "../context/CartContext"; // Cart context
import { useAuth } from "../context/authContext"; // Auth context

const BookCard = ({ id, title, author, price, image }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart(); // cart context
  const { user } = useAuth(); // auth context
  const [favorite, setFavorite] = useState(false);

  const handleAddToCart = () => {
    if (!user) {
      alert("Login to add books to your cart 🔒");
      navigate("/login");
      return;
    }

    // Make sure image is a full URL
    const fullImage = image.startsWith("http") ? image : `http://localhost:5000${image}`;

    const success = addToCart({
      id,
      title,
      author,
      price,
      image: fullImage,
    });

    if (success) {
      alert("Book added to cart ✅");
    }
  };

  return (
    <div className="relative bg-white rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      
      {/* Price Badge */}
      <div className="absolute top-2 right-2 bg-indigo-600 text-white px-3 py-1 rounded-full font-bold shadow">
        ${Number(price).toLocaleString()}
      </div>

      {/* Book Image */}
      <div className="overflow-hidden h-64">
        <img
          src={image.startsWith("http") ? image : `http://localhost:5000${image}`}
          alt={title}
          className="w-full h-full object-cover rounded-t-lg transform hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-4 flex flex-col gap-2">
        <h3
          className="font-semibold text-lg hover:text-indigo-600 cursor-pointer"
          onClick={() => navigate(`/books/${id}`)}
        >
          {title}
        </h3>
        <p
          className="text-gray-600 hover:text-gray-800 cursor-pointer"
          onClick={() => alert(`View more books by ${author}`)}
        >
          {author}
        </p>

        {/* Action Buttons */}
        <div className="flex gap-2 mt-3">
          <button
            onClick={() => navigate(`/books/${id}`)}
            className="flex-1 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
          >
            View Details
          </button>

          <button
            onClick={() => setFavorite(!favorite)}
            className={`p-2 rounded-full border ${favorite ? "bg-red-500 text-white border-red-500" : "text-gray-400 border-gray-300"} hover:bg-red-500 hover:text-white transition-all`}
          >
            <FaHeart />
          </button>

          <button
            onClick={handleAddToCart} // add to cart
            className="p-2 rounded-full bg-yellow-400 text-black hover:bg-yellow-500 transition-all flex items-center justify-center"
          >
            <FaCartPlus />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
