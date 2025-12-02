import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Style/Dashboard.css";
import NavBar from "./NavBar";


function Dashboard({ setIsLoggedIn }) {
  const [user, setUser] = useState(null);
  const [darkMode, setDarkMode] = useState(false); 
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await fetch(`${import.meta.env.VITE_API_BASE_URL}/user/logout`, {
        method: "POST",
        credentials: "include",
      });
      setIsLoggedIn(false);
      navigate("/login?logout=true"); 
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const handleToggleDark = () => {
    setDarkMode(prev => !prev);
    if (!darkMode) {
      document.body.style.backgroundColor = "#121212";
      document.body.style.color = "#fff";
    } else {
      document.body.style.backgroundColor = "#fff";
      document.body.style.color = "#000";
    }
  };

  useEffect(() => {
  const fetchDashboard = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/user/profile`, {
        method: "GET",
        credentials: "include",
      });

      if (res.ok) {
        const data = await res.json();

        setIsLoggedIn(true);
        setUser(data.user || data);
      } else {
        setIsLoggedIn(false);
        navigate("/login");
      }
    } catch (err) {
      setIsLoggedIn(false);
      navigate("/login");
    }
  };

  fetchDashboard();
}, [navigate, setIsLoggedIn]);


  if (!user) return <p className="loading">Loading...</p>;

  return (
    <div>
      <NavBar
        username={user.name}
        profilePic={user.profilePic || "default-profile.png"}
        onLogout={handleLogout}
        onToggleDark={handleToggleDark}
      />
    
    </div>
  );
}

export default Dashboard;
