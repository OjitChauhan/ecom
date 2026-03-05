import { useState } from "react";
import {
  AiOutlineHome,
  AiOutlineShopping,
  AiOutlineLogin,
  AiOutlineUserAdd,
  AiOutlineShoppingCart,
  AiOutlineMenu,
  AiOutlineClose,
} from "react-icons/ai";
import { FaHeart, FaSun, FaMoon } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useLogoutMutation } from "../../redux/api/usersApiSlice";
import { logout } from "../../redux/features/auth/authSlice";
import FavoritesCount from "../Products/FavoritesCount";

const navItems = [
  { label: "Home", icon: AiOutlineHome, link: "/" },
  { label: "Shop", icon: AiOutlineShopping, link: "/shop" },
  { label: "Cart", icon: AiOutlineShoppingCart, link: "/cart", badge: true },
  { label: "Favorites", icon: FaHeart, link: "/favorite", favorites: true },
];

const Navigation = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);

  // Theme state wrapper tied to HTML class
  const [isDarkMode, setIsDarkMode] = useState(
    () => document.documentElement.className.includes("dark")
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [logoutApiCall] = useLogoutMutation();

  const logoutHandler = async () => {
    try {
      await logoutApiCall().unwrap();
      dispatch(logout());
      navigate("/login");
    } catch (error) {
      console.error(error);
    }
  };

  const toggleTheme = () => {
    const html = document.documentElement;
    if (html.classList.contains("dark")) {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDarkMode(false);
    } else {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDarkMode(true);
    }
  };

  // Dropdown items
  const userMenu =
    userInfo && (
      <ul className="absolute right-0 top-full mt-2 min-w-[190px] bg-background/95 dark:bg-primary/95 backdrop-blur-md rounded-lg shadow-lg shadow-black/5 dark:shadow-black/40 py-2 z-50 border border-zinc-200 dark:border-zinc-800 transition-colors">
        {userInfo.isAdmin && (
          <>
            <li>
              <Link
                to="/admin/dashboard"
                className="block px-4 py-2 hover:bg-zinc-100 hover:text-black dark:hover:bg-[#152340] dark:hover:text-secondary transition-colors"
                onClick={() => setUserDropdown(false)}
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                to="/admin/productlist"
                className="block px-4 py-2 hover:bg-zinc-100 hover:text-black dark:hover:bg-[#152340] dark:hover:text-secondary transition-colors"
                onClick={() => setUserDropdown(false)}
              >
                Products
              </Link>
            </li>
            <li>
              <Link
                to="/admin/categorylist"
                className="block px-4 py-2 hover:bg-zinc-100 hover:text-black dark:hover:bg-[#152340] dark:hover:text-secondary transition-colors"
                onClick={() => setUserDropdown(false)}
              >
                Category
              </Link>
            </li>
            <li>
              <Link
                to="/admin/orderlist"
                className="block px-4 py-2 hover:bg-zinc-100 hover:text-black dark:hover:bg-[#152340] dark:hover:text-secondary transition-colors"
                onClick={() => setUserDropdown(false)}
              >
                Orders
              </Link>
            </li>
            <li>
              <Link
                to="/admin/userlist"
                className="block px-4 py-2 hover:bg-zinc-100 hover:text-black dark:hover:bg-[#152340] dark:hover:text-secondary transition-colors"
                onClick={() => setUserDropdown(false)}
              >
                Users
              </Link>
            </li>
          </>
        )}
        <li>
          <Link
            to="/profile"
            className="block px-4 py-2 hover:bg-zinc-100 hover:text-black dark:hover:bg-[#152340] dark:hover:text-secondary transition-colors"
            onClick={() => setUserDropdown(false)}
          >
            Profile
          </Link>
        </li>
        <li>
          <button
            onClick={() => {
              setUserDropdown(false);
              logoutHandler();
            }}
            className="block w-full text-left px-4 py-2 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30 dark:hover:text-red-400 transition-colors"
          >
            Logout
          </button>
        </li>
      </ul>
    );

  return (
    <nav className="w-full bg-background/90 dark:bg-primary/90 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800/50 z-50 sticky top-0 transition-colors duration-300">
      {/* First line: nav layout */}
      <div className="flex items-center justify-between px-3 md:px-8 py-3 relative">
        {/* Hamburger for mobile */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-zinc-200 dark:hover:bg-[#152340] text-textPrimary dark:text-background transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <AiOutlineMenu size={28} />
        </button>

        {/* Centered Logo/Brand */}
        <div className="flex-1 flex justify-center">
          <Link to="/" className="text-xl font-bold tracking-tight text-textPrimary dark:text-secondary select-none">
            SHOPX
          </Link>
        </div>

        {/* Right side (theme toggle + user/login) */}
        <div className="absolute top-1/2 right-3 md:right-8 -translate-y-1/2 flex items-center gap-2 sm:gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-zinc-200 dark:hover:bg-[#152340] text-zinc-600 dark:text-zinc-400 transition-all duration-300"
            aria-label="Toggle Theme"
          >
            <div className={`transition-transform duration-500 ${isDarkMode ? "rotate-[360deg] text-secondary" : "rotate-0 text-textPrimary"}`}>
              {isDarkMode ? <FaSun size={18} /> : <FaMoon size={18} />}
            </div>
          </button>

          {userInfo ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setUserDropdown((prev) => !prev)}
                className="inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium text-textPrimary hover:text-black dark:text-zinc-300 dark:hover:text-secondary hover:bg-zinc-200 dark:hover:bg-[#152340] transition-colors focus:outline-none"
              >
                {userInfo.username}
                <svg
                  className={`ml-1.5 w-4 h-4 transition-transform duration-200 ${userDropdown ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {userDropdown && userMenu}
            </div>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center px-4 py-1.5 rounded-lg text-sm font-medium text-background bg-textPrimary hover:bg-black dark:bg-secondary dark:hover:bg-yellow-400 dark:text-primary transition-colors"
            >
              <AiOutlineLogin className="mr-1.5" /> Login
            </Link>
          )}
        </div>
      </div>

      {/* Second line: Nav Tabs with increased space */}
      <div className="flex flex-nowrap overflow-x-auto no-scrollbar md:justify-center py-2 gap-6 md:gap-12 transition-colors duration-300 px-4">
        {navItems.map(({ label, icon: Icon, link, badge }) => (
          <Link
            to={link}
            key={label}
            className="flex items-center gap-2 px-2 py-1.5 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-secondary whitespace-nowrap transition-colors"
          >
            <Icon size={18} />
            <span>{label}</span>
            {badge && cartItems.length > 0 && (
              <span className="ml-1 px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-secondary text-primary dark:bg-secondary dark:text-primary">
                {cartItems.reduce((a, c) => a + c.qty, 0)}
              </span>
            )}
          </Link>
        ))}
      </div>

      {/* Drawer for mobile nav */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute left-0 top-0 h-full w-64 bg-background dark:bg-primary flex flex-col shadow-2xl py-6 px-4 transition-transform border-r border-zinc-200 dark:border-zinc-800"
          >
            <button
              className="self-end mb-4 p-2 rounded-lg hover:bg-zinc-200 dark:hover:bg-[#152340] transition-colors"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation"
            >
              <AiOutlineClose size={24} className="text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-secondary" />
            </button>
            {navItems.map(({ label, icon: Icon, link, badge }) => (
              <Link
                to={link}
                key={label}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-secondary hover:bg-zinc-200 dark:hover:bg-[#152340] transition-colors font-medium"
              >
                <Icon size={20} />
                <span>{label}</span>
                {badge && cartItems.length > 0 && (
                  <span className="ml-auto px-2 py-0.5 text-[10px] font-bold rounded-full bg-secondary text-primary dark:bg-secondary dark:text-primary">
                    {cartItems.reduce((a, c) => a + c.qty, 0)}
                  </span>
                )}
              </Link>
            ))}
            <hr className="my-4 border-zinc-100 dark:border-zinc-800" />
            {userInfo ? (
              <div className="relative">
                <button
                  type="button"
                  className="w-full flex justify-between items-center px-4 py-3 rounded-lg text-sm font-medium text-textPrimary dark:text-zinc-300 bg-zinc-200 dark:bg-[#152340] focus:outline-none hover:text-black dark:hover:text-secondary"
                  onClick={() => setUserDropdown((prev) => !prev)}
                >
                  {userInfo.username}
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${userDropdown ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {userDropdown && (
                  <div className="mt-2 bg-background dark:bg-primary rounded-lg shadow-lg border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-black/5 dark:shadow-black/40">
                    {userInfo.isAdmin && (
                      <div className="py-1">
                        <Link to="/admin/dashboard" className="block px-4 py-2.5 text-sm hover:bg-zinc-200 dark:hover:bg-[#152340] hover:text-black dark:hover:text-secondary" onClick={() => setUserDropdown(false)}>Dashboard</Link>
                        <Link to="/admin/productlist" className="block px-4 py-2.5 text-sm hover:bg-zinc-200 dark:hover:bg-[#152340] hover:text-black dark:hover:text-secondary" onClick={() => setUserDropdown(false)}>Products</Link>
                        <Link to="/admin/categorylist" className="block px-4 py-2.5 text-sm hover:bg-zinc-200 dark:hover:bg-[#152340] hover:text-black dark:hover:text-secondary" onClick={() => setUserDropdown(false)}>Category</Link>
                        <Link to="/admin/orderlist" className="block px-4 py-2.5 text-sm hover:bg-zinc-200 dark:hover:bg-[#152340] hover:text-black dark:hover:text-secondary" onClick={() => setUserDropdown(false)}>Orders</Link>
                        <Link to="/admin/userlist" className="block px-4 py-2.5 text-sm hover:bg-zinc-200 dark:hover:bg-[#152340] hover:text-black dark:hover:text-secondary" onClick={() => setUserDropdown(false)}>Users</Link>
                      </div>
                    )}
                    <div className="py-1 border-t border-zinc-200 dark:border-zinc-800">
                      <Link to="/profile" className="block px-4 py-2.5 text-sm hover:bg-zinc-200 dark:hover:bg-[#152340] hover:text-black dark:hover:text-secondary" onClick={() => setUserDropdown(false)}>
                        Profile
                      </Link>
                    </div>
                    <div className="py-1 border-t border-zinc-100 dark:border-zinc-800">
                      <button onClick={() => { setUserDropdown(false); logoutHandler(); }} className="block w-full text-left px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 font-medium">
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-medium text-background bg-textPrimary hover:bg-black dark:bg-secondary dark:hover:bg-yellow-400 dark:text-primary transition-colors mt-4"
              >
                <AiOutlineLogin className="mr-2" />
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
