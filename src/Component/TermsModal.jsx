import { useEffect, useState } from "react";
import "../Style/TermsModal.css";

export function TermsModal({ contactId, onClose }) {
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (contactId) {
      fetch(`${import.meta.env.VITE_API_BASE_URL}/api/contacts/${contactId}`, {
        credentials: "include",
      })
        .then((res) => res.json())
        .then((data) => {
          setContact(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [contactId]);

  if (!contactId) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>Contact Info</h2>
          <button className="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="modal-body">
          {loading && <p>Loading...</p>}
          {contact && (
            <>
              <img
                src={contact.picture || "/default-profile.png"}
                alt={contact.name}
                className="user-picture"
              />
              <h3>{contact.name}</h3>
              <p>Email: {contact.email}</p>
              <p>Phone: {contact.phoneNumber}</p>
              <p>Address: {contact.address?.replace(/\r\n/g, ", ")}</p>
            </>
          )}
        </div>
        <div className="modal-footer">
          <button className="btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
