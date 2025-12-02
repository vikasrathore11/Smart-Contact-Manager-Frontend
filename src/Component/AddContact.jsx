
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "./NavBar";
import "../Style/AddContact.css";

import { 
  FaUser, 
  FaEnvelope, 
  FaPhone, 
  FaGlobe, 
  FaLinkedin, 
  FaFileImage, 
  FaHome, 
  FaInfoCircle 
} from "react-icons/fa";

function AddContact() {
  const [user, setUser] = useState(null);
  const [isFavorite, setFavorite] = useState(false);
  const [errors, setErrors] = useState({});
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate("/login");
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
          setUser(data);
        } else {
          navigate("/login");
        }
      } catch (err) {
        console.error(err);
        navigate("/login");
      }
    };
    fetchDashboard();
  }, [navigate]);

  if (!user) return <p className="loading">Loading...</p>;

  // File change handler with preview
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);

    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setPreviewUrl(objectUrl);
    } else {
      setPreviewUrl(null);
    }
  };

  // Form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    const formData = new FormData();
    formData.append("name", e.target.name.value);
    formData.append("email", e.target.email.value);
    formData.append("phoneNumber", e.target.phoneNumber.value);
    formData.append("address", e.target.address.value);
    formData.append("discription", e.target.discription.value);
    formData.append("isFavorite", isFavorite);
    formData.append("websiteLink", e.target.website.value);
    formData.append("linkedLinkLink", e.target.linkedin.value);

    if (selectedFile) {
      formData.append("contactImage", selectedFile);
    }

    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/user/contacts/add`, {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      if (res.ok) {
        alert("Contact added successfully!");
        e.target.reset();
        setFavorite(false);
        setSelectedFile(null);
        setPreviewUrl(null);
      } else {
        const errorResponse = await res.json().catch(() => null);
        if (errorResponse && errorResponse.errors) {
          setErrors(errorResponse.errors);
        } else {
          alert("Failed to add contact");
        }
      }
    } catch (err) {
      console.error(err);
      alert("Error submitting form");
    }
  };

  return (
   <div className="main">
     <NavBar
      username={user.name}
      profilePic={user.profilePic || "default-profile.png"}
      onLogout={handleLogout}
    >
     <div className="page1">
       <div className="contact-form-container page">
        <h2>Add New Contact</h2>
        <p>Add a client that will be stored on cloud...</p>

        <form className="contact-form" onSubmit={handleSubmit}>
          {/* Name */}
          <div className="input-group">
            <FaUser className="input-icon" />
            <input name="name" type="text" placeholder="Contact Name" />
          </div>
          {errors.name && <p className="error">{errors.name}</p>}

          {/* Email */}
          <div className="input-group">
            <FaEnvelope className="input-icon" />
            <input name="email" type="email" placeholder="Contact Email" />
          </div>
          {errors.email && <p className="error">{errors.email}</p>}

          {/* Phone */}
          <div className="input-group">
            <FaPhone className="input-icon" />
            <input name="phoneNumber" type="text" placeholder="Contact Phone" />
          </div>
          {errors.phoneNumber && <p className="error">{errors.phoneNumber}</p>}

          {/* Address */}
          <div className="input-group">
            <FaHome className="input-icon" />
            <textarea name="address" placeholder="Contact Address"></textarea>
          </div>
          {errors.address && <p className="error">{errors.address}</p>}

          {/* Description */}
          <div className="input-group">
            <FaInfoCircle className="input-icon" />
            <textarea name="discription" placeholder="Contact Description"></textarea>
          </div>
          {errors.discription && <p className="error">{errors.discription}</p>}

          {/* Website & LinkedIn */}
          <div className="links">
            <div className="input-group">
              <FaGlobe className="input-icon" />
              <input name="website" type="url" placeholder="Website URL" />
            </div>
            {errors.websiteLink && <p className="error">{errors.websiteLink}</p>}

            <div className="input-group">
              <FaLinkedin className="input-icon" />
              <input name="linkedin" type="url" placeholder="LinkedIn URL" />
            </div>
            {errors.linkedLinkLink && <p className="error">{errors.linkedLinkLink}</p>}
          </div>

          {/* File Upload */}
<div className="file-upload input-group">
  <FaFileImage className="input-icon" />
  <input
    name="contactImage"
    type="file"
    onChange={handleFileChange}
    accept="image/*"
  />
</div>

{/* File Preview */}
{selectedFile && (
  <div style={{ marginTop: "5px", textAlign: "center" }}>
    <p style={{ color: "#a62323ff" }}>Selected File: {selectedFile.name}</p>
    {previewUrl && (
      <img
        src={previewUrl}
        alt="Preview"
        style={{ width: "120px", marginTop: "5px", borderRadius: "5px" }}
      />
    )}
  </div>
)}

{errors.contactImage && (
  <p className="error" style={{ color: "red" }}>
    {errors.contactImage}
  </p>
)}


          <button type="submit">Add Contact</button>
        </form>
      </div>
     </div>
    </NavBar>
   </div>
  );
}

export default AddContact;
