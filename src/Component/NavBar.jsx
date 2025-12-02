import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { LogOut } from "lucide-react";


import {
  LayoutDashboard,
  Users,
  Inbox,
  Home,
  ShoppingBag,
  LogIn,
  UserPlus,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import "../Style/NavBar.css";

export default function NavBar({ username, profilePic, onLogout, children }) {
  const [active, setActive] = useState("Dashboard");
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "Profile", icon: <Home size={20} />,path:"/user/profile" },
    { name: "Add-Contact", icon: <Inbox size={20} />, path: "/user/contacts/add" },
    { name: "Contacts", icon: <Users size={20} />, path : "/user/contacts" },
   { name: "Direct Message", icon: <MessageCircle size={20} />  },
   { name: "Logout", icon: <LogOut size={20} />,path:"/login" },

  ];

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark");
  };

  return (
    <div className="main-container">
      {sidebarOpen && <div className="overlay" onClick={() => setSidebarOpen(false)}></div>}

      <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <div className="logo">SCM2.0</div>
          <button className="close-btn" onClick={() => setSidebarOpen(false)}>
            <X size={22} />
          </button>
        </div>
        <nav>
          {menuItems.map((item, index) => (
            <div
              key={index}
              className={`menu-item ${active === item.name ? "active" : ""}`}
              onClick={() => {
                setActive(item.name);
                setSidebarOpen(false);
                if (item.path) navigate(item.path);
              }}
            >
              <div className="menu-left">
                {item.icon}
                <span>{item.name}</span>
              </div>
            </div>
          ))}
        </nav>
      </div>

      <div className="content">
        <div className="topbar">
          <button className="hamburger" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className="buttons">
            <button onClick={toggleDarkMode}>{darkMode ? "Light Mode" : "Dark Mode"}</button>

            {username && (
              <div className="profile-menu">
                <button className="profile-toggle" onClick={() => setProfileOpen(!profileOpen)}>
                  <img src={profilePic} alt="Profile" className="profile-pic-small" />
                  <span className="name-orignal"> {username}</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="page">{children}</div>
      </div>
    </div>
  );
}
