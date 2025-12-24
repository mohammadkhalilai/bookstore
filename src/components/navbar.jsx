
import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes, FaShoppingCart, FaBook } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed w-full z-50 bg-black/30 backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <FaBook className="text-white text-3xl transition-transform duration-300 group-hover:scale-110" />
            <span className="text-white text-2xl font-bold tracking-wide transition-colors duration-300 group-hover:text-yellow-400">
              BookStore
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {[
              { name: "Home", path: "/" },
              { name: "Books", path: "/books" },
              { name: "About", path: "/about" },
              { name: "Contact", path: "/contact" },
            ].map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-white font-semibold relative px-2 py-1 transition-all duration-300 hover:text-yellow-400 group"
              >
                {link.name}
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}

            <Link
              to="/cart"
              className="text-white font-semibold flex items-center hover:text-yellow-400 transition-all duration-300"
            >
              <FaShoppingCart className="mr-1" /> Cart
            </Link>

            <Link
              to="/login"
              className="bg-yellow-400 text-black px-5 py-2 rounded-md font-semibold hover:bg-yellow-500 hover:shadow-lg transition-all duration-300"
            >
              Login
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu} className="text-white focus:outline-none text-2xl">
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-black/40 backdrop-blur-md px-4 pt-4 pb-6 space-y-3 transition-all duration-300 ${
          isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        {[
          { name: "Home", path: "/" },
          { name: "Books", path: "/books" },
          { name: "About", path: "/about" },
          { name: "Contact", path: "/contact" },
        ].map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className="block text-white font-semibold hover:text-yellow-400 transition-all duration-300"
            onClick={toggleMenu}
          >
            {link.name}
          </Link>
        ))}

        <Link
          to="/cart"
          className="block text-white font-semibold hover:text-yellow-400 flex items-center"
          onClick={toggleMenu}
        >
          <FaShoppingCart className="mr-1" /> Cart
        </Link>

        <Link
          to="/login"
          className="w-full block bg-yellow-400 text-black px-4 py-2 rounded-md font-semibold text-center hover:bg-yellow-500 hover:shadow-lg transition-all duration-300"
          onClick={toggleMenu}
        >
          Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
