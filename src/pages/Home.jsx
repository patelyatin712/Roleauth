import { useNavigate } from "react-router-dom";
import { Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import UserDashboard from "./UserDashboard";
import Button from "@mui/material/Button";
import { toast } from "react-toastify";
function Home() {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [search, setSearch] = useState("");
  const [data, setData] = useState(
    JSON.parse(localStorage.getItem("users")) || []
  );
  const [filter, setfilterdata] = useState(
    JSON.parse(localStorage.getItem("users")) || []
  );

  const navigate = useNavigate();
  const userData = JSON.parse(localStorage.getItem("loggedUser"));
  const totalPages = data;
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentData = data.slice(indexOfFirst, indexOfLast);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("loggedUser"));
  }, []);
  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  const handleDelete = (user) => {
    let found = data.filter((users) => {
      return user.email !== users.email;
    });
    toast.success("User Deleted successfully");
    localStorage.setItem("users", JSON.stringify(found));
    setData(found);
  };

  const handleSearch = (value) => {
    const query = value.toLowerCase();
    setSearch(value);

    if (query.trim() !== "") {
      const filtered = filter.filter(
        (p) =>
          p.email.toLowerCase().includes(query) ||
          p.role.toLowerCase().includes(query)
      );
      setData(filtered);
    } else {
      setData(filter);
    }
  };
  return (
    <>
      {userData.role == "admin" ? (
        <div className="p-6 bg-white rounded-2xl shadow-md overflow-x-auto">
          <h2 className="text-xl font-semibold mb-4 text-slate-800">
            Admin Dashboard
          </h2>
          <Button
            type="button"
            onClick={() => {
              localStorage.removeItem("accessToke");
              localStorage.removeItem("loggedUser");
              navigate("/login");
            }}
            size="small"
          >
            Logout
          </Button>
          <div>
            <label className="block text-sm font-medium mb-1">
              Search Title
            </label>
            <input
              type="text"
              className="w-full border px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 m-5"
              placeholder="Search title and role..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>
          <table className="w-full border-collapse text-left text-sm md:text-base">
            <thead>
              <tr className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                <th className="p-3 rounded-l-lg">#</th>
                <th className="p-3">Email</th>
                <th className="p-3">Role</th>
                <th className="p-3 text-center rounded-r-lg">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentData.length > 0 ? (
                currentData.map((user, index) => (
                  <tr
                    key={index}
                    className="border-b border-slate-200 hover:bg-slate-50 transition-all"
                  >
                    <td className="p-3 text-slate-700 font-medium">
                      {(currentPage - 1) * itemsPerPage + index + 1}
                    </td>
                    <td className="p-3">{user?.email}</td>
                    <td className="p-3">{user?.role}</td>
                    <td className="p-3 flex justify-center gap-3">
                      {/* <Button
                    size="sm"
                    variant="outline"
                    className="hover:bg-yellow-100 text-yellow-600"
                    onClick={() => onEdit(user.id)}
                  >
                    <Pencil className="w-4 h-4" />
                  </Button> */}
                      <button
                        size="sm"
                        variant="destructive"
                        className="hover:bg-red-100 text-red-600"
                        onClick={() => handleDelete(user)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="text-center text-slate-500 py-6 italic"
                  >
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex flex-col md:flex-row justify-between items-center mt-6 gap-3">
              <div className="flex items-center gap-2 text-slate-700">
                <span>Rows per page:</span>
                <select
                  value={itemsPerPage}
                  onChange={handleItemsPerPageChange}
                  className="border border-slate-300 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                >
                  ← Previous
                </button>

                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    variant={currentPage === i + 1 ? "default" : "outline"}
                    size="sm"
                    onClick={() => handlePageChange(i + 1)}
                  >
                    {i + 1}
                  </button>
                ))}

                <button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  Next →
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <UserDashboard />
      )}
    </>
  );
}
export default Home;
