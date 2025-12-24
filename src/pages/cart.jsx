import { useCart } from "../context/CartContext";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";

const CartPage = () => {
  const { cart, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  const totalPrice = cart.reduce((sum, item) => sum + Number(item.price), 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    alert("Checkout successful!");
    clearCart();
    navigate("/"); 
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-100 to-gray-200 p-16">
      <h1 className="text-5xl font-extrabold mb-12 text-center text-gray-800 drop-shadow-md tracking-wide">
        Your Cart
      </h1>

      {cart.length === 0 ? (
        <div className="text-center text-gray-500">
          <p className="text-xl mb-4">Your cart is empty.</p>
          <Link
            to="/books"
            className="inline-block text-blue-700 hover:text-blue-500 font-bold text-lg underline transition-colors"
          >
            Browse Books
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-8">
          {cart.map((book, index) => (
            <motion.div
              key={book.id || index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex items-center gap-6 bg-white p-6 rounded-3xl shadow-2xl border-l-4 border-blue-700 hover:shadow-blue-300/40 transition-all">
              
              <div className="w-28 h-28 flex-shrink-0 overflow-hidden rounded-xl shadow-md hover:scale-105 transition-transform duration-300">
                <img
                  src={book.image.startsWith("http") ? book.image : `http://localhost:5000${book.image}`}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
              </div>

              
              <div className="flex-1 flex flex-col gap-1">
                <h2 className="text-2xl font-bold text-gray-800">{book.title}</h2>
                <p className="text-gray-500 italic">{book.author}</p>
                <p className="text-yellow-600 font-semibold text-lg">
                  ${Number(book.price).toLocaleString()}
                </p>
              </div>
              
              <button
                onClick={() => removeFromCart(book.id)}
                className="py-2 px-5 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl shadow-md hover:scale-105 transition-transform duration-300"
              >
                Remove
              </button>
            </motion.div>
          ))}

          
         <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 
    bg-gradient-to-r from-white to-gray-200 p-6 rounded-3xl shadow-xl 
    border-t-4 border-gray-400 transition-all duration-300 hover:shadow-gray-400/50">

  {/* Total */}
  <h3 className="text-3xl font-extrabold text-gray-800 tracking-wide drop-shadow-sm">
    Total: ${totalPrice.toLocaleString()}
  </h3>

  {/* Buttons */}
  <div className="flex gap-4 flex-wrap">
    <button
      onClick={handleCheckout}
      className="py-3 px-6 bg-gray-800 hover:bg-gray-700 text-white font-bold 
        rounded-xl shadow-md hover:scale-105 transform transition-transform duration-300"
    >
      Checkout
    </button>
    <button
      onClick={clearCart}
      className="py-3 px-6 bg-gray-400 hover:bg-gray-300 text-gray-900 font-bold 
        rounded-xl shadow-md hover:scale-105 transform transition-transform duration-300"
    >
      Clear Cart
    </button>
  </div>
</div>



        </div>
      )}
    </div>
  );
};

export default CartPage;
