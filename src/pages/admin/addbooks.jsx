import { useState } from "react";
import { FaInfoCircle } from "react-icons/fa";

const AddBook = ({ onNewBook }) => {
  const [form, setForm] = useState({
    title: "",
    author: "",
    price: "",
    description: "",
    image: null,
    featured: false,
  });
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "file") {
      setForm({ ...form, image: files[0] });
      setPreview(URL.createObjectURL(files[0]));
    } else if (type === "checkbox") {
      setForm({ ...form, [name]: checked });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.author || !form.price || !form.description) {
      alert("Please fill in all required fields");
      return;
    }

    const data = new FormData();
    data.append("title", form.title);
    data.append("author", form.author);
    data.append("price", form.price);
    data.append("description", form.description);
    if (form.image) data.append("image", form.image);
    data.append("featured", form.featured);

    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/books", {
        method: "POST",
        body: data,
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      const result = await res.json();
      if (!res.ok) {
        alert(result.error || "Failed to add book");
        return;
      }

      alert(result.message);

      // Pass the new book object to AdminPanel
      if (onNewBook) onNewBook(result);

      setForm({ title: "", author: "", price: "", description: "", image: null, featured: false });
      setPreview(null);
    } catch (err) {
      console.error(err);
      alert("Failed to add book");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-10 rounded-3xl shadow-2xl bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-white border border-gray-600">
      <h2 className="text-4xl font-extrabold mb-10 text-center text-gray-200">
        Add New Book
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {["title", "author", "price"].map((field) => (
          <input
            key={field}
            type={field === "price" ? "number" : "text"}
            name={field}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            value={form[field]}
            onChange={handleChange}
            className="p-4 rounded-2xl bg-gray-800 placeholder-gray-400 text-white font-semibold border border-gray-700 focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-all shadow-md hover:shadow-green-500/30"
            required
          />
        ))}

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="p-4 rounded-2xl bg-gray-800 placeholder-gray-400 text-white font-semibold border border-gray-700 focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-all shadow-md hover:shadow-green-500/30"
          required
        />

        <input
          type="file"
          name="image"
          onChange={handleChange}
          className="p-3 rounded-2xl bg-gray-800 text-white font-semibold border border-gray-700 focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-all shadow-md hover:shadow-green-500/30"
        />

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="featured"
            checked={form.featured}
            onChange={handleChange}
          />
          Featured
        </label>

        {preview && (
          <div className="flex justify-center mt-3">
            <img
              src={preview}
              alt="Preview"
              className="w-40 h-40 object-cover rounded-xl border-2 border-green-500 shadow-lg"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="py-4 rounded-2xl bg-gradient-to-r from-gray-700 via-gray-800 to-gray-900 text-white font-bold hover:scale-105 hover:brightness-110 transition-all shadow-lg shadow-green-500/30"
        >
          {loading ? "Adding..." : "Add Book"}
        </button>
      </form>

      <div className="mt-8 p-6 bg-gray-800/70 rounded-2xl border border-gray-600 shadow-inner space-y-3">
        <h3 className="text-xl font-bold flex items-center gap-2 text-green-400">
          <FaInfoCircle /> Admin Tips
        </h3>
        <ul className="list-disc list-inside text-gray-300 space-y-1">
          <li>Use clear and concise book titles.</li>
          <li>Ensure author names are spelled correctly.</li>
          <li>Price should be numeric and in USD ($).</li>
          <li>Upload high-quality cover images for better appearance.</li>
          <li>Descriptions should be engaging but concise.</li>
        </ul>
      </div>
    </div>
  );
};

export default AddBook;
