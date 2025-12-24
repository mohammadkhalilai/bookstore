import { useState } from "react";
import { Mail, Phone, MapPin, Send, Star } from "lucide-react";

const ContactUs = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully! (UI only)");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-white to-blue-50 pt-28 px-4 md:px-8 overflow-hidden">
      {/* Floating Magical Particles */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-10 left-5 w-4 h-4 bg-blue-400 rounded-full animate-bounce-slow opacity-40"></div>
        <div className="absolute bottom-20 right-10 w-3 h-3 bg-yellow-400 rounded-full animate-bounce-slow opacity-30"></div>
        <div className="absolute top-1/2 right-20 w-5 h-5 bg-cyan-400 rounded-full animate-bounce-slow opacity-20"></div>
        <div className="absolute bottom-1/3 left-10 w-3 h-3 bg-purple-400 rounded-full animate-bounce-slow opacity-25"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-500 animate-gradientText">
            Contact Us
          </h1>
          <p className="text-gray-700 text-lg md:text-xl max-w-2xl mx-auto">
            Have a question about a book, your order, or a partnership? We’re here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="bg-white rounded-3xl shadow-xl p-10 space-y-8 hover:shadow-2xl hover:scale-105 transition-transform duration-300">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Get in Touch</h2>

            <div className="flex items-center gap-4">
              <Mail className="text-blue-600" />
              <span className="text-gray-700 font-medium">support@bookstore.com</span>
              <Star className="text-yellow-400 animate-pulse" size={16} />
            </div>

            <div className="flex items-center gap-4">
              <Phone className="text-blue-600" />
              <span className="text-gray-700 font-medium">+961 70 000 000</span>
              <Star className="text-yellow-400 animate-pulse" size={16} />
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-blue-600" />
              <span className="text-gray-700 font-medium">Beirut, Lebanon</span>
              <Star className="text-yellow-400 animate-pulse" size={16} />
            </div>

            <p className="text-gray-600 pt-4">
              Our team is available <strong>Sunday – Friday, 9:00 AM – 6:00 PM</strong>.
            </p>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl shadow-xl p-10 hover:shadow-2xl hover:scale-105 transition-transform duration-300">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Send Us a Message</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />

              <textarea
                name="message"
                placeholder="Your Message"
                rows="6"
                value={form.message}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-blue-600 text-white font-semibold py-4 rounded-xl hover:bg-blue-700 hover:shadow-lg transition transform hover:scale-105"
              >
                <Send size={20} /> Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

   
     
    </div>
  );
};

export default ContactUs;
