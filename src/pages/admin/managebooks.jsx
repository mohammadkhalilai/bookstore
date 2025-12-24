import { useEffect, useState } from "react";
import axios from "axios";
import { FaTrash, FaEdit } from "react-icons/fa";

const ManageBooks = () => {
  const [books, setBooks] = useState([]);
  const [editingBook, setEditingBook] = useState(null);
  const [form, setForm] = useState({
    title: "",
    author: "",
    price: "",
    description: "",
    image: null,
  });

  const token = localStorage.getItem("token");

  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/books", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = res.data;
      const mappedData = data.map((b) => ({
        ...b,
        book_id: b.book_id || b.id,
      }));

      setBooks(mappedData);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch books");
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleDelete = async (book_id) => {
    if (!book_id) {
      alert("Book ID is missing!");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this book?")) return;

    try {
      const res = await axios.delete(`http://localhost:5000/books/${book_id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert(res.data.message);
      setBooks((prev) => prev.filter((book) => book.book_id !== book_id));
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Delete failed");
    }
  };

  const handleEditClick = (book) => {
    setEditingBook(book);
    setForm({
      title: book.title,
      author: book.author,
      price: book.price,
      description: book.description,
      image: null,
    });
  };

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setForm({ ...form, image: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editingBook) return;

    const data = new FormData();
    data.append("title", form.title);
    data.append("author", form.author);
    data.append("price", form.price);
    data.append("description", form.description);
    if (form.image) data.append("image", form.image);

    try {
      await axios.put(`http://localhost:5000/books/${editingBook.book_id}`, data, {
        headers: { Authorization: `Bearer ${token}` },
      });

      await fetchBooks();
      setEditingBook(null);
      setForm({ title: "", author: "", price: "", description: "", image: null });
      alert("Book updated successfully ✅");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Update failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 p-8 text-white">
      <h1 className="text-4xl font-extrabold mb-12 text-center text-gray-300">
        Manage Books
      </h1>

      {editingBook && (
        <div className="mb-10 p-6 rounded-3xl bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800 shadow-2xl border border-gray-700">
          <h2 className="text-2xl font-bold mb-4 text-gray-200">Edit Book</h2>
          <form onSubmit={handleUpdate} className="flex flex-col gap-4">
            {["title", "author", "price"].map((field) => (
              <input
                key={field}
                type={field === "price" ? "number" : "text"}
                name={field}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={form[field]}
                onChange={handleChange}
                className="p-3 rounded-xl bg-gray-700/80 placeholder-gray-400 text-white font-semibold border border-gray-600 focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all shadow-md hover:shadow-green-500/30"
                required
              />
            ))}
            <textarea
              name="description"
              placeholder="Description"
              value={form.description}
              onChange={handleChange}
              className="p-3 rounded-xl bg-gray-700/80 placeholder-gray-400 text-white font-semibold border border-gray-600 focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all shadow-md hover:shadow-green-500/30"
              required
            />
            <input
              type="file"
              name="image"
              onChange={handleChange}
              className="p-3 rounded-xl bg-gray-700/80 text-white font-semibold border border-gray-600 focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all shadow-md hover:shadow-green-500/30"
            />
            <div className="flex gap-4 mt-2">
              <button className="flex-1 py-3 rounded-xl bg-gray-600 hover:bg-gray-500 font-bold text-white shadow-lg transition-all">
                Update Book
              </button>
              <button
                type="button"
                onClick={() => setEditingBook(null)}
                className="flex-1 py-3 rounded-xl bg-gray-700 hover:bg-gray-600 font-bold text-white shadow-lg transition-all"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {books.length === 0 ? (
        <p className="text-center text-xl text-gray-400 mt-10">No books available</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {books.map((book) => (
            <div
              key={book.book_id}
              className="bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-gray-700 hover:shadow-green-500/30 transition transform hover:-translate-y-2 hover:scale-105"
            >
              <img
                src={book.image ? `http://localhost:5000${book.image}` : "/placeholder.png"}
                alt={book.title}
                className="w-full h-60 object-cover"
              />
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-200/90">{book.title}</h3>
                  <p className="text-gray-400">{book.author}</p>
                  <p className="text-green-400 font-bold mt-1">{Number(book.price).toLocaleString()}$</p>
                  <p className="text-gray-500 mt-2 text-sm line-clamp-3">{book.description}</p>
                </div>
                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => handleEditClick(book)}
                    className="flex-1 py-2 rounded-xl bg-gray-700 hover:bg-gray-600 text-white font-bold flex items-center justify-center gap-2 transition shadow-md"
                  >
                    <FaEdit /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(book.book_id)}
                    className="flex-1 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold flex items-center justify-center gap-2 transition shadow-md"
                  >
                    <FaTrash /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageBooks;
