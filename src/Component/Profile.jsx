import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Style/Profile.css";
import NavBar from "./NavBar";


function Profile() {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/user/profile`, {
          method: "GET",
          credentials: "include",
        });

        if (res.ok) {
          const data = await res.json();
          console.log(" Profile API Response:", data);
          setIsLoggedIn(true);
          setUser(data.user || data);
        } else {
          setIsLoggedIn(false);
          navigate("/login");
        }
      } catch (err) {
        setIsLoggedIn(false);
        console.error(" Error fetching profile:", err);
        navigate("/login");
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await fetch(`${import.meta.env.VITE_API_BASE_URL}/user/logout`, {
        method: "POST",
        credentials: "include",
      });
      setIsLoggedIn(false);
      navigate("/login?logout=true");
    } catch (err) {
      console.error(" Logout failed:", err);
    }
  };

  const handleCloseProfile = () => {
    navigate("/dashboard");
  };

  if (!user) return <p className="loading">Loading Profile...</p>;

  return (

   <>




 <NavBar/>
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <img
            src={user.profilePic || "https://i.pravatar.cc/150?img=13"}
            alt="Profile"
            className="profile-pic"
          />
          <h2 className="profile-name">{user.name}</h2>
          <p className="profile-email">{user.email}</p>
        </div>

        <div className="profile-body">
          {user.about ? (
            <p className="profile-about">{user.about}</p>
          ) : (
            <p className="profile-about-empty">No bio available.</p>
          )}

          <p>
            Email Status:{" "}
            {user.verify ? (
              <span style={{ color: "green", fontWeight: "bold" }}>✅ Verified</span>
            ) : (
              <span style={{ color: "red", fontWeight: "bold" }}>❌ Not Verified</span>
            )}
          </p>


        </div>

        <div className="profile-actions">
          <button className="btn1 close-btn1" onClick={handleCloseProfile}>
            Close Profile </button>
          <button className="btn edit-btn">Edit Profile</button>

          <button className="btn logout-btn" onClick={handleLogout}>
            Logout
          </button> </div>

      </div>
    </div>
   </>
  );
}

export default Profile;
