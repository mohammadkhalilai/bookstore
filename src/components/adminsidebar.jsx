import { Link, useLocation } from "react-router-dom";
import { FaBook, FaPlus, FaList, FaStar, FaUsers } from "react-icons/fa";

const AdminSidebar = () => {
  const location = useLocation();

  const sections = [
    {
      title: "General",
      links: [{ name: "Dashboard", path: "/admin", icon: <FaBook /> }],
    },
    {
      title: "Books",
      links: [
        { name: "Add Book", path: "/admin/add", icon: <FaPlus /> },
        { name: "Manage Books", path: "/admin/manage", icon: <FaList /> },
        { name: "Manage Featured", path: "/admin/featured", icon: <FaStar /> },
      ],
    },
    {
      title: "Users",
      links: [{ name: "Manage Users", path: "/admin/users", icon: <FaUsers /> }],
    },
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white min-h-screen fixed shadow-2xl">
      
      {/* Header */}
      <div className="p-6 text-2xl font-extrabold tracking-wider border-b border-gray-700 mb-6 flex items-center justify-center">
        <FaBook className="mr-2 text-blue-400" />
        Admin Panel
      </div>

      {/* Sections */}
      <div className="px-2">
        {sections.map((section, idx) => (
          <div key={idx} className="mb-6">
            <h3 className="px-6 text-sm font-semibold text-gray-400 uppercase mb-2">
              {section.title}
            </h3>
            <ul className="space-y-2">
              {section.links.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className={`
                        flex items-center gap-4 px-6 py-3 rounded-lg transition-all
                        hover:bg-gray-700 hover:translate-x-1 hover:shadow-lg
                        ${isActive ? "bg-gray-800 font-bold shadow-lg" : "bg-gray-900"}
                      `}
                    >
                      <span className="text-lg">{link.icon}</span>
                      <span className="text-md">{link.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="absolute bottom-6 w-full text-center text-gray-500 text-sm">
        &copy; 2025 BookStore Admin
      </div>
    </div>
  );
};

export default AdminSidebar;
