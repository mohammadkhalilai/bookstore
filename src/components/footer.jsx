

import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-indigo-700 via-teal-600 to-cyan-500 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        
        <div>
          <h3 className="text-xl font-bold mb-4">BookStore</h3>
          <p className="text-gray-100">
            Your ultimate destination for thousands of books. Discover, read, and enjoy your favorite books with us.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-yellow-400 transition-colors">Home</Link>
            </li>
            <li>
              <Link to="/books" className="hover:text-yellow-400 transition-colors">Books</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-yellow-400 transition-colors">About</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-yellow-400 transition-colors">Contact</Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-yellow-400 transition-colors">Login</Link>
            </li>
          </ul>
        </div>

        
        <div>
          <h3 className="text-xl font-bold mb-4">Follow Us</h3>
          <div className="flex space-x-4 mb-4">
            <a href="#" className="hover:text-yellow-400 transition-colors"><FaFacebookF /></a>
            <a href="#" className="hover:text-yellow-400 transition-colors"><FaTwitter /></a>
            <a href="#" className="hover:text-yellow-400 transition-colors"><FaInstagram /></a>
            <a href="#" className="hover:text-yellow-400 transition-colors"><FaLinkedinIn /></a>
          </div>
          <p className="text-gray-100">Email: support@bookstore.com</p>
          <p className="text-gray-100">Phone: +961 71 000 000</p>
        </div>
      </div>

     
      <div className="mt-10 border-t border-white/20 pt-6 text-center text-gray-200 text-sm">
        &copy; 2025 BookStore. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
