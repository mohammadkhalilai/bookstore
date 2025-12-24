
import { useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { FaTrash, FaBook, FaPlus, FaStar, FaUsers } from "react-icons/fa";
import axios from "axios";

import AdminSidebar from "../../components/adminsidebar";
import AddBook from "./addbooks";
import ManageBooks from "./managebooks";
import ManageFeatured from "./managefeatured";
import ManageUsers from "./manageusers";

const AdminPanel = () => {
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [featuredBooks, setFeaturedBooks] = useState([]);

  const token = localStorage.getItem("token");

  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/books", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setBooks(
        res.data.map((b) => ({
          ...b,
          book_id: b.book_id || b.id,
        }))
      );
    } catch (err) {
      console.error(err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchFeatured = async () => {
    try {
      const res = await axios.get("http://localhost:5000/books/featured");
      setFeaturedBooks(
        res.data.map((b) => ({
          ...b,
          book_id: b.book_id || b.id,
        }))
      );
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBooks();
    fetchUsers();
    fetchFeatured();
  }, []);

  const handleDelete = async (book_id) => {
    if (!window.confirm("Delete this book?")) return;

    try {
      await axios.delete(`http://localhost:5000/books/${book_id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setBooks((prev) => prev.filter((b) => b.book_id !== book_id));
      setFeaturedBooks((prev) => prev.filter((b) => b.book_id !== book_id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddBook = () => {
    fetchBooks();
    fetchFeatured();
  };

  return (
    <div className="flex">
      <AdminSidebar />

      <div className="ml-64 flex-1 bg-gray-100 min-h-screen p-8">
        <Routes>
          <Route path="add" element={<AddBook onNewBook={handleAddBook} />} />
          <Route path="manage" element={<ManageBooks />} />
          <Route path="featured" element={<ManageFeatured />} />
          <Route path="users" element={<ManageUsers />} />

          <Route
            path=""
            element={
              <>
                <h1 className="text-4xl font-bold mb-10 text-center text-gray-800">
                  Welcome, Admin
                </h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                  {[
                    {
                      title: "Total Books",
                      value: books.length,
                      icon: <FaBook className="text-3xl mx-auto mb-2" />,
                    },
                    {
                      title: "Users",
                      value: users.length,
                      icon: <FaUsers className="text-3xl mx-auto mb-2" />,
                    },
                    {
                      title: "Featured",
                      value: featuredBooks.length,
                      icon: <FaStar className="text-3xl mx-auto mb-2" />,
                    },
                  ].map((m, i) => (
                    <div
                      key={i}
                      className="bg-white p-6 rounded-xl shadow-lg text-center"
                    >
                      {m.icon}
                      <h2 className="font-bold text-xl">{m.title}</h2>
                      <p className="text-2xl mt-2">{m.value}</p>
                    </div>
                  ))}

                  <Link
                    to="/admin/add"
                    className="bg-gray-800 text-white p-6 rounded-xl shadow-lg flex flex-col items-center justify-center hover:bg-gray-900 transition"
                  >
                    <FaPlus className="text-3xl mb-2" />
                    <span>Add Book</span>
                  </Link>
                </div>

                <h2 className="text-2xl font-semibold mb-6">
                  Recently Added Books
                </h2>

                {books.length === 0 ? (
                  <p className="text-center text-gray-500">
                    No books added yet
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {books.slice(-6).map((book) => (
                      <div
                        key={book.book_id}
                        className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
                      >
                        {book.image && (
                          <img
                            src={`http://localhost:5000${book.image}`}
                            alt={book.title}
                            className="w-full h-48 object-cover"
                            onError={(e) =>
                              (e.currentTarget.style.display = "none")
                            }
                          />
                        )}

                        <div className="p-4">
                          <h3 className="text-xl font-bold">{book.title}</h3>
                          <p className="text-gray-600">{book.author}</p>

                          <p className="text-green-600 font-semibold">
                            {book.price}$
                          </p>

                          <p className="text-gray-500 text-sm mt-2 line-clamp-3">
                            {book.description || "No description"}
                          </p>

                          <button
                            onClick={() => handleDelete(book.book_id)}
                            className="mt-4 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded w-full"
                          >
                            <FaTrash className="inline mr-2" />
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            }
          />
        </Routes>
      </div>
    </div>
  );
};

export default AdminPanel;
