import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Load cart from localStorage
  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) setCart(JSON.parse(storedCart));
  }, []);

  // Save cart to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Add book to cart
  const addToCart = (book) => {
    const bookId = book.id || book.book_id; // support both id formats
    const exists = cart.find((b) => b.id === bookId);

    if (exists) {
      alert("This book is already in your cart!");
      return false; // optional: indicate failure
    }

    const bookToAdd = {
  id: book.id || book.book_id,
  title: book.title,
  author: book.author,
  price: book.price,
  image: book.image
    ? book.image.startsWith("http")
      ? book.image
      : `http://localhost:5000${book.image}` // prepend server URL if relative
    : "/placeholder.png",
};


    setCart((prev) => [...prev, bookToAdd]);
    alert("Book added to cart ✅"); // show alert here
    return true; // optional: indicate success
  };

  // Remove book from cart
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((b) => b.id !== id));
  };

  // Clear entire cart
  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

// Hook for easy access
export const useCart = () => useContext(CartContext);
