import { useEffect, useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import "../styles/layout.css";
import "../styles/loader.css";
import Loader from "../pages/Loader";
import api from "../axios";
import axios from "axios";
import {
  FaHome, FaCalendarAlt, FaTasks,
  FaBook, FaUser, FaSignOutAlt
} from "react-icons/fa";

function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  const isActive = (path) => location.pathname === path;

  const handleLogout = async () => {
    try {
      await api.get("/sanctum/csrf-cookie");
      const csrf = document.cookie
        .split("; ")
        .find((row) => row.startsWith("XSRF-TOKEN="))
        ?.split("=")[1];

      await axios.post("http://localhost:8000/logout", {}, {
        withCredentials: true,
        headers: {
          "X-XSRF-TOKEN": decodeURIComponent(csrf),
        },
      });

      navigate("/app-login");
    } catch (err) {
      console.error("Logout greška", err);
    }
  };

  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timeout);
  }, [location.pathname]);

  return (
    <>
      {loading && <Loader />}
      <div className="layout">
        <aside className="sidebar">
          <h2 className="logo">MyStudyLite</h2>
          <nav className="nav">
            <ul>
              <li className={isActive("/") ? "active" : ""}>
                <Link to="/"><FaHome className="icon" /> Početna</Link>
              </li>
              <li className={isActive("/calendar") ? "active" : ""}>
                <Link to="/calendar"><FaCalendarAlt className="icon" /> Kalendar</Link>
              </li>
              <li className={isActive("/tasks") ? "active" : ""}>
                <Link to="/tasks"><FaTasks className="icon" /> Zadaci</Link>
              </li>
              <li className={isActive("/subjects") ? "active" : ""}>
                <Link to="/subjects"><FaBook className="icon" /> Predmeti</Link>
              </li>
              <li className={isActive("/profile") ? "active" : ""}>
                <Link to="/profile"><FaUser className="icon" /> Profil</Link>
              </li>
            </ul>
          </nav>

          <button className="logout-btn" onClick={handleLogout}>
            <FaSignOutAlt className="icon" /> Odjavi se
          </button>
        </aside>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </>
  );
}

export default Layout;
