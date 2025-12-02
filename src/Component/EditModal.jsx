

import { useEffect, useState } from "react";
import "../Style/AddContact.css";
import { 
  FaUser, FaEnvelope, FaPhone, FaGlobe, 
  FaLinkedin, FaFileImage, FaHome, FaInfoCircle 
} from "react-icons/fa";

export function EditModal({ contactId, onClose, onUpdated }) {
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  useEffect(() => {
    if (contactId) {
      fetch(`${import.meta.env.VITE_API_BASE_URL}/api/contacts/${contactId}`, {
        credentials: "include",
      })
        .then((res) => res.json())
        .then((data) => {
          setContact(data);
          if (data.picture) setPreviewUrl(data.picture);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Fetch Error:", err);
          setLoading(false);
        });
    }
  }, [contactId]);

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

  const handleUpdate = async (e) => {
  e.preventDefault();

  const contactData = {
    name: contact.name,
    email: contact.email,
    phoneNumber: contact.phoneNumber,
    address: contact.address,
    discription: contact.discription,
    websiteLink: contact.websiteLink,
    linkedInLink: contact.linkedInLink,
  };

  
  const formData = new FormData();
  formData.append("contactData", JSON.stringify(contactData)); 
  if (selectedFile) {
    formData.append("image", selectedFile); 
  }

  try {
    const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/update/${contactId}`, {
      method: "PUT",
      body: formData, 
      credentials: "include",
    });

    if (res.ok) {
      alert(" Contact updated successfully!");
      onUpdated();
      onClose();
    } else {
      const errorText = await res.text();
      console.error("Update failed:", errorText);
      alert("⚠️ Failed to update contact!");
    }
  } catch (err) {
    console.error("Update Error:", err);
    alert("⚠️ Error while updating contact.");
  }
};

  if (!contactId || loading) {
    return (
      <div className="modal-overlay">
        <div className="modal">
          <p>Loading contact...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>Edit Contact</h2>
          <button className="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="modal-body">
          <form className="contact-form" onSubmit={handleUpdate}>
            {/* Name */}
            <div className="input-group">
              <FaUser className="input-icon" />
              <input
                type="text"
                value={contact.name || ""}
                onChange={(e) => setContact({ ...contact, name: e.target.value })}
                placeholder="Contact Name"
                required
              />
            </div>

            {/* Email */}
            <div className="input-group">
              <FaEnvelope className="input-icon" />
              <input
                type="email"
                value={contact.email || ""}
                onChange={(e) => setContact({ ...contact, email: e.target.value })}
                placeholder="Contact Email"
              />
            </div>

            {/* Phone */}
            <div className="input-group">
              <FaPhone className="input-icon" />
              <input
                type="text"
                value={contact.phoneNumber || ""}
                onChange={(e) =>
                  setContact({ ...contact, phoneNumber: e.target.value })
                }
                placeholder="Contact Phone"
              />
            </div>

            {/* Address */}
            <div className="input-group">
              <FaHome className="input-icon" />
              <textarea
                value={contact.address || ""}
                onChange={(e) =>
                  setContact({ ...contact, address: e.target.value })
                }
                placeholder="Contact Address"
              />
            </div>

            {/* Description */}
            <div className="input-group">
              <FaInfoCircle className="input-icon" />
              <textarea
                value={contact.discription || ""}
                onChange={(e) =>
                  setContact({ ...contact, discription: e.target.value })
                }
                placeholder="Contact Description"
              />
            </div>

            {/* Website & LinkedIn */}
            <div className="links">
              <div className="input-group">
                <FaGlobe className="input-icon" />
                <input
                  type="url"
                  value={contact.websiteLink || ""}
                  onChange={(e) =>
                    setContact({ ...contact, websiteLink: e.target.value })
                  }
                  placeholder="Website URL"
                />
              </div>

              <div className="input-group">
                <FaLinkedin className="input-icon" />
                <input
                  type="url"
                  value={contact.linkedInLink || ""}
                  onChange={(e) =>
                    setContact({ ...contact, linkedInLink: e.target.value })
                  }
                  placeholder="LinkedIn URL"
                />
              </div>
            </div>

            {/* File Upload */}
            <div className="file-upload input-group">
              <FaFileImage className="input-icon" />
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
              />
            </div>

            {/* Preview */}
            {previewUrl && (
              <div style={{ marginTop: "10px", textAlign: "center" }}>
                <img
                  src={previewUrl}
                  alt="Preview"
                  style={{
                    width: "120px",
                    borderRadius: "5px",
                    marginTop: "5px",
                  }}
                />
              </div>
            )}

            <div className="modal-footer">
              <button type="submit" className="btn">
                Save Changes
              </button>
              <button
                type="button"
                className="btn btn-alt"
                onClick={onClose}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

