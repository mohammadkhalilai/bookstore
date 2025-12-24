import { useEffect, useState } from "react";
import axios from "axios";
import { FaUser, FaUserShield, FaTrash, FaSearch } from "react-icons/fa";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUsers(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setUsers([]);
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    const token = localStorage.getItem("token");

    try {
      await axios.delete(`http://localhost:5000/users/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      fetchUsers();
    } catch (err) {
      console.error(err);
      alert("Failed to delete user");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(
    (u) =>
      u.full_name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 rounded-3xl text-white shadow-2xl">
      <h1 className="text-3xl font-extrabold mb-6 text-white/90 flex items-center gap-2">
        <FaUserShield className="text-green-400" /> Manage Users
      </h1>

      {/* Search */}
      <div className="mb-6 flex items-center gap-2">
        <FaSearch className="text-gray-400" />
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 p-3 rounded-xl bg-gray-800 placeholder-gray-400 text-white font-semibold border border-gray-700 focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-all shadow-md"
        />
      </div>

      {/* Users Table */}
      <div className="overflow-x-auto rounded-xl shadow-lg">
        <table className="w-full min-w-[600px] border-collapse text-white">
          <thead>
            <tr className="bg-gray-800/90">
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Role</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-4 text-center text-gray-400">
                  No users found
                </td>
              </tr>
            ) : (
              filteredUsers.map((u) => (
                <tr
                  key={u.user_id}
                  className="border-t border-gray-700 hover:bg-gray-700/50 transition-all"
                >
                  <td className="p-3 flex items-center gap-2">
                    {u.role === "admin" ? (
                      <FaUserShield className="text-green-400" />
                    ) : (
                      <FaUser className="text-gray-400" />
                    )}
                    {u.full_name}
                  </td>
                  <td className="p-3">{u.email}</td>
                  <td className="p-3 flex items-center gap-1">
                    {u.role === "admin" ? (
                      <span className="text-green-400 font-semibold">Admin</span>
                    ) : (
                      <span className="text-gray-300 font-semibold">User</span>
                    )}
                  </td>
                  <td className="p-3">
                    {u.role !== "admin" && (
                      <button
                        onClick={() => deleteUser(u.user_id)}
                        className="flex items-center gap-2 bg-red-600 px-4 py-2 rounded-xl hover:bg-red-700 font-semibold transition-all shadow-md"
                      >
                        <FaTrash /> Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-6 p-4 bg-gray-800/60 rounded-xl border border-gray-600 shadow-inner flex items-center gap-2 text-gray-300">
        <FaUserShield className="text-green-400" /> 
        <span>Admins cannot be deleted. You can manage users and their roles here.</span>
      </div>
    </div>
  );
};

export default ManageUsers;
