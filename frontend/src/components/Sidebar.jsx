import { useState, useEffect } from "react";
import { FiLogOut } from "react-icons/fi";
import { TbSquareToggle } from "react-icons/tb";
import { useNavigate } from "react-router-dom";
import { useGetMenuItemsQuery } from "../App/AllApis";
import { slideToast } from "../utils/customToast";
import { FaHome, FaUser, FaShoppingCart } from "react-icons/fa";
import { jwtDecode } from "jwt-decode";
import config from "../../config";

export const Sidebar = ({ activeTab, setActiveTab }) => {
  const { data, isLoading, isError } = useGetMenuItemsQuery();
  const menuItems = data || [];

  const [isOpen, setIsOpen] = useState(false);

  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUser(decoded);

        console.log('decoded:', decoded)
      } catch (err) {
        console.error("Invalid token", err);
      }
    }
  }, []);

  useEffect(() => {
    const path = location.pathname.replace("/", "");
    setActiveTab(path);
  }, [location.pathname]);

  const menuIcons = {
    customers: <FaUser className="text-lg" />,
    orders: <FaShoppingCart className="text-lg" />,
  };

  return (
    <>
      {/* Mobile Toggle */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white border border-gray-200 rounded-lg shadow"
        onClick={() => setIsOpen(!isOpen)}
      >
        <TbSquareToggle className="text-xl text-gray-700" />
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed md:fixed top-0 left-0 h-screen w-64 bg-white border-r border-gray-200 flex flex-col z-40 transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex items-center gap-2">

          {user && (
            <div className="flex items-center gap-2">
              {console.log('user.image', user.image)}
              <img
                src={config.baseUrl + user.image ? config.baseUrl + user.image : "/default-avatar.png"}
                alt="user avatar"
                className="w-10 h-10 rounded-full object-cover"
              />

              <h2 className="text-lg font-semibold text-gray-800">{user.name}</h2>
            </div>
          )}

          {/* <button
            className="hover:cursor-pointer ml-4"
            onClick={() => {
              setActiveTab("dashboard");
              navigate("/dashboard");
              setIsOpen(false);
            }}
          >
            <FaHome className="w-10 h-5" />
          </button> */}

        </div>

        {/* Menu */}
        <div className="flex-1 p-4 overflow-y-auto space-y-2">
          {isLoading && (
            <p className="text-sm text-gray-500">Loading menu...</p>
          )}

          {isError && (
            <p className="text-sm text-red-500">Failed to load menu</p>
          )}


          {!isLoading && !isError && (
            <>
              {/* Dashboard */}
              <button
                onClick={() => {
                  setActiveTab("dashboard");
                  setIsOpen(false);
                  navigate("/dashboard");
                }}
                className={`w-full flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition
  ${activeTab === "dashboard"
                    ? "bg-blue-50 text-blue-600 border border-blue-100"
                    : "text-gray-700 hover:bg-gray-100"
                  }`}
              >
                <FaHome className="text-lg" />
                <span>Dashboard</span>
              </button>

              {menuItems.map((item) => (
                <button
                  key={item.menuId}
                  onClick={() => {
                    setActiveTab(item.menuName);
                    setIsOpen(false);
                    navigate(`/${item.menuName}`);
                  }}
                   className={`w-full flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition
  ${activeTab === item.menuName
                    ? "bg-blue-50 text-blue-600 border border-blue-100"
                    : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {menuIcons[item.menuName?.toLowerCase()] || <FaHome className="text-lg" />}
                  {item.menuName}
                </button>
              ))}
            </>
          )}
        </div>

        {/* Logout */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/login");
              slideToast('logout successfull', 'success')

            }}
            className="w-full flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-900 text-white py-2.5 rounded-lg text-sm font-medium transition"
          >
            <FiLogOut />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};