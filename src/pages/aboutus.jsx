
import { BookOpen, Users, Heart } from "lucide-react";
import { motion } from "framer-motion";

const AboutUs = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <div className="min-h-screen pt-28 px-4 md:px-8 bg-white">
     
      <div className="relative rounded-3xl shadow-xl overflow-hidden mb-20">
        <motion.img
          src="https://images.unsplash.com/photo-1512820790803-83ca734da794"
          alt="Books"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          initial={{ scale: 1 }}
          animate={{ scale: 1.03 }}
          transition={{ duration: 20 }}
        />
        <div className="relative max-w-6xl mx-auto py-32 text-center">
          <motion.h1
            className="text-5xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent"
            style={{ backgroundImage: "linear-gradient(90deg, #3b82f6, #06b6d4, #1e40af, #0ea5e9)" }}
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            About Our Bookstore
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl max-w-2xl mx-auto text-gray-700"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Connecting readers to their favorite books since 2025. Explore, discover, and join our community of book lovers.
          </motion.p>
        </div>
      </div>

     
      <motion.div
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 mb-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        {[
          { icon: BookOpen, title: "Our Mission", desc: "Provide a wide variety of books to inspire, educate, and entertain readers of all ages." },
          { icon: Users, title: "Our Community", desc: "Build a welcoming space for readers to share ideas, reviews, and discover new authors." },
          { icon: Heart, title: "Our Passion", desc: "Books are our heart. Every recommendation, event, and service is designed to spark joy in reading." },
        ].map((card, idx) => (
          <motion.div
            key={idx}
            className="bg-white rounded-3xl shadow-xl p-10 text-center hover:shadow-2xl hover:scale-105 transition-transform cursor-pointer"
          >
            <card.icon className="mx-auto mb-4 text-blue-600" size={48} />
            <h2 className="text-2xl font-bold mb-2">{card.title}</h2>
            <p className="text-gray-600">{card.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      
      <motion.div
        className="max-w-6xl mx-auto mb-20 flex flex-col md:flex-row items-center gap-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <motion.img
          src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
          alt="Bookstore"
          className="w-full md:w-1/2 rounded-3xl shadow-xl hover:scale-105 transition-transform"
        />
        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Story</h2>
          <p className="text-gray-600 mb-4">
            Founded in 2025 as a small local shop, our bookstore has grown into an online community connecting readers across Lebanon. Our focus has always been on quality, diversity, and exceptional service.
          </p>
          <p className="text-gray-600">
            Whether you’re looking for the latest bestseller, a timeless classic, or a hidden gem, our team is here to guide you and ensure you find the perfect book.
          </p>
        </div>
      </motion.div>

     
      <motion.div
        className="max-w-6xl mx-auto mb-20 relative"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Our Journey</h2>
        <div className="relative border-l-2 border-gray-300 ml-6">
          {[2025, 2026, 2027].map((year) => (
            <div key={year} className="mb-10 ml-6 relative">
              <div className="absolute w-4 h-4 bg-blue-600 rounded-full -left-8 border-2 border-white top-1"></div>
              <p className="text-blue-600 font-semibold mb-1">{year}</p>
              <p className="text-gray-600">
                {year === 2025
                  ? "Our bookstore opened its doors, bringing a curated selection of books to local readers."
                  : year === 2026
                  ? "Expanded online presence and launched our website to reach readers nationwide."
                  : "Introduced community events, book clubs, and author meetups."}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      
      <motion.div
        className="max-w-6xl mx-auto mb-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Meet Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { name: "Sara Khalil", role: "Founder & CEO", img: "https://randomuser.me/api/portraits/women/44.jpg" },
            { name: "Rami Haddad", role: "Head of Marketing", img: "https://randomuser.me/api/portraits/men/35.jpg" },
            { name: "Lina Fares", role: "Customer Relations", img: "https://randomuser.me/api/portraits/women/65.jpg" },
          ].map((member, idx) => (
            <motion.div
              key={idx}
              className="bg-white rounded-3xl shadow-xl p-8 text-center relative overflow-hidden cursor-pointer hover:scale-105 transition-transform"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-32 h-32 mx-auto rounded-full mb-4 shadow-md"
              />
              <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
              <p className="text-gray-600">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="bg-blue-600 text-white rounded-3xl shadow-xl p-16 text-center mb-20"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Our Newsletter</h2>
        <p className="mb-8 text-lg md:text-xl">
          Stay updated with the latest books, offers, and events from our bookstore.
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-4 max-w-xl mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-5 py-4 rounded-xl text-gray-800 w-full md:w-auto flex-1 focus:outline-none"
          />
          <button className="bg-white text-blue-600 font-bold px-8 py-4 rounded-xl hover:bg-gray-100 transition transform hover:scale-105">
            Subscribe
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default AboutUs;
