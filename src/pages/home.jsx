import { useEffect, useState } from "react";
import axios from "axios"; 
import BookCard from "../components/bookCard";
import { motion } from "framer-motion";

const Home = () => {
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [latestBooks, setLatestBooks] = useState([]);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/books/featured");
        setFeaturedBooks(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setFeaturedBooks([]);
      }
    };

    const fetchLatest = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/books/latest");
        setLatestBooks(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setLatestBooks([]);
      }
    };

    fetchFeatured();
    fetchLatest();
  }, []);

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 1 } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 via-gray-200 to-gray-300 overflow-hidden">

      {/* Hero Section */}
      <motion.section
        className="bg-gradient-to-r from-blue-700 via-teal-600 to-cyan-500 text-white py-28"
        initial="hidden"
        animate="visible"
        variants={fadeIn}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row items-center gap-10">
          <motion.div
            className="md:w-1/2 text-center md:text-left"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 1 } }}
          >
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 animate-gradient-text">
              Welcome to BookStore
            </h1>
            <p className="text-lg md:text-2xl mb-8">
              Discover thousands of books and start your next adventure!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="/books"
                className="bg-gradient-to-r from-blue-400 via-teal-300 to-cyan-400 text-gray-900 px-6 py-3 rounded-md font-semibold hover:scale-110 transition-transform shadow-lg hover:shadow-cyan-300/50"
              >
                Browse Books
              </a>
              <a
                href="/contact"
                className="border-2 border-white px-6 py-3 rounded-md font-semibold hover:bg-white hover:text-gray-900 transition-colors shadow hover:shadow-white/50"
              >
                Contact Us
              </a>
            </div>
          </motion.div>

          <motion.div
            className="md:w-1/2 flex justify-center md:justify-end"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 1 } }}
          >
            <img
              src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=80"
              alt="Books"
              className="rounded-3xl shadow-2xl w-full md:w-4/5 transform hover:scale-105 transition-transform"
            />
          </motion.div>
        </div>
      </motion.section>

      {/* Why Choose Section */}
      <motion.section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 text-center">
          Why Choose BookStore
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {["Curated Collections", "Fast Delivery", "Community Reviews"].map(
            (title, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-3xl shadow-xl p-8 text-center hover:shadow-2xl hover:scale-105 transition-transform"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
              >
                <h3 className="text-xl font-bold mb-2">{title}</h3>
                <p className="text-gray-600">
                  {title === "Curated Collections"
                    ? "Hand-picked books from every genre to ensure quality and variety."
                    : title === "Fast Delivery"
                    ? "Get your books delivered quickly to your doorstep anywhere in Lebanon."
                    : "Read real reviews and join discussions with fellow book lovers."}
                </p>
              </motion.div>
            )
          )}
        </div>
      </motion.section>

      {/* Featured Section */}
      <motion.section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 text-center">
          Featured Books
        </h2>

        {featuredBooks.length === 0 ? (
          <p className="text-center text-gray-500 text-xl italic">
            No featured books yet. Please check back later!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {featuredBooks.map((book, idx) => (
              <motion.div
                key={book.book_id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <BookCard
                  id={book.book_id}
                  title={book.title}
                  author={book.author}
                  price={book.price}
                  image={
                    book.image
                      ? `http://localhost:5000${book.image}`
                      : "https://via.placeholder.com/200x300?text=No+Image"
                  }
                  link={`/books/${book.book_id}`} // optional: link to book details
                />
              </motion.div>
            ))}
          </div>
        )}
      </motion.section>

      {/* Latest Arrivals */}
      <motion.section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 text-center">
          Latest Arrivals
        </h2>

        {latestBooks.length === 0 ? (
          <p className="text-center text-gray-500 text-xl italic">
            No new books yet. Stay tuned for the latest arrivals!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {latestBooks.map((book, idx) => (
              <motion.div
                key={book.book_id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <BookCard
                  id={book.book_id}
                  title={book.title}
                  author={book.author}
                  price={book.price}
                  image={
                    book.image
                      ? `http://localhost:5000${book.image}`
                      : "https://via.placeholder.com/150"
                  }
                  link={`/books/${book.book_id}`} // optional
                />
              </motion.div>
            ))}
          </div>
        )}
      </motion.section>

      {/* Newsletter */}
      <motion.section
        className="bg-gradient-to-r from-blue-700 via-teal-600 to-cyan-500 text-white py-16 rounded-3xl mx-4 md:mx-8 my-16 shadow-xl"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Join our Book Lovers Community
          </h2>
          <p className="text-lg md:text-xl mb-6">
            Sign up for our newsletter to get the latest books, offers, and events.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-5 py-3 rounded-md w-full sm:flex-1 text-gray-800 focus:outline-none"
            />
            <button className="bg-yellow-400 px-6 py-3 rounded-md font-semibold hover:scale-105 transition-transform shadow-lg hover:shadow-yellow-300/50">
              Subscribe
            </button>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;
