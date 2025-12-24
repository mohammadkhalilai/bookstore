import { AuthProvider } from "./context/authContext";
import { CartProvider } from "./context/CartContext"; // Ensure correct casing
import { Route, Routes, useLocation, Navigate } from "react-router-dom";

import "./App.css";


import Home from "./pages/home";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Books from "./pages/books";
import BookDetails from "./pages/bookdetails";
import Login from "./pages/login";
import Signup from "./pages/signup";
import AdminPanel from "./pages/admin/adminpanel";
import AddBook from "./pages/admin/addbooks";
import ContactUs from "./pages/contacts";
import AboutUs from './pages/aboutus'
import Cart from './pages/cart'

function App() {
  const location = useLocation();
  const hideNavbar = location.pathname.startsWith("/admin");
  const hideFooter = location.pathname.startsWith("/admin");

  return (
    <AuthProvider>
      <CartProvider>
        {/* Navbar only for non-admin pages */}
        {!hideNavbar && <Navbar />}

        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<Books />} />
          <Route path="/books/:id" element={<BookDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/contact" element={<ContactUs/>}/>
          <Route path="/about" element={<AboutUs />} />
          <Route path="/cart" element = {<Cart/>}/>

          {/* Admin Routes */}
          <Route path="/admin/*" element={<AdminPanel />}>
            {/* Nested admin routes inside AdminPanel */}
            <Route path="add" element={<AddBook />} />
            {/* You can add more nested routes here */}
          </Route>

          {/* Catch-all for unknown routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {/* Footer only for non-admin pages */}
        {!hideFooter && <Footer />}
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
