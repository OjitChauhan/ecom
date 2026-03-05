import { Outlet } from "react-router-dom";
import Navigation from "./pages/Auth/Navigation";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./pages/Admin/Footer";
import { useEffect } from "react";

const App = () => {
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

    // Use saved theme if it exists, otherwise use OS preference (fallback to dark if none)
    // We default to dark mode if no saved theme and no OS preference
    const isDarkMode = savedTheme === "dark" || (!savedTheme && (prefersDark !== false));

    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, []);

  return (
    <div className="bg-background dark:bg-primary min-h-screen text-textPrimary dark:text-background transition-colors duration-300">
      <ToastContainer
        theme={localStorage.getItem("theme") === "dark" ? "dark" : "light"}
      />
      <Navigation />
      <main className="py-3">
        <Outlet />
        <Footer />
      </main>
    </div>
  );
};

export default App;

