

import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import NavBar from "./NavBar";
import "../Style/Contacts.css";
import * as XLSX from "xlsx";

import {
  FaPhone,
  FaLinkedin,
  FaLink,
  FaTrash,
  FaPen,
  FaEye,
} from "react-icons/fa";
import { TermsModal } from "./TermsModal"; 


function Contacts() {
  <script src="https://cdnjs.cloudflare.com/ajax/libs/TableExport/5.2.0/js/tableexport.min.js" integrity="sha512-XmZS54be9JGMZjf+zk61JZaLZyjTRgs41JLSmx5QlIP5F+sSGIyzD2eJyxD4K6kGGr7AsVhaitzZ2WTfzpsQzg==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
  const [user, setUser] = useState(null);
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(3);
  const [totalPages, setTotalPages] = useState(0);
  const [openTermsId, setOpenTermsId] = useState(null); 

  const navigate = useNavigate();
  const location = useLocation();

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
        navigate("/login");
      }
    };
    fetchDashboard();
  }, [navigate]);

  const fetchContacts = async () => {
    try {
      const url = `${import.meta.env.VITE_API_BASE_URL}/user/contacts/search?keyword=${encodeURIComponent(
        search
      )}&page=${page}&size=${size}&sortBy=name&direction=asc`;

      const res = await fetch(url, {
        method: "GET",
        credentials: "include",
      });

      const data = await res.json();

      if (data && data.content) {
        setContacts(data.content);
        setTotalPages(data.totalPages);
      } else {
        setContacts([]);
        setTotalPages(0);
      }
    } catch (err) {
      console.error("Error fetching contacts:", err);
    }
  };

  useEffect(() => {
    const delaySearch = setTimeout(() => {
      fetchContacts();
    }, 400);
    return () => clearTimeout(delaySearch);
  }, [page, size, search]);

  const handleDelete = async (contactId) => {
    if (!window.confirm("Do you want to delete this contact?")) return;

    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/delete/${contactId}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (res.ok) {
        alert(" Contact deleted!");
        fetchContacts(); // list refresh
      } else {
        const msg = await res.text();
        alert(" Delete failed: " + msg);
      }
    } catch (err) {
      console.error(err);
      alert("Server error: " + err.message);
    }
  };



  const exportTableToExcel = () => {

    if (!contacts || contacts.length === 0) {
      alert("No data to export!");
      return;
    }

    const ws = XLSX.utils.json_to_sheet(contacts);

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Contacts");

    const fileName = `Contacts_${new Date().toISOString().split("T")[0]}.xlsx`;

    XLSX.writeFile(wb, fileName);
  };


  const handleEdit = (id) => {
    navigate(`/user/contacts/edit/${id}`);
  };


  if (!user) return <p className="loading">Loading...</p>;

  return (
    <NavBar
      username={user.name}
      profilePic={user.profilePic || "default-profile.png"}
      onLogout={handleLogout}
    >
      <div className="contacts-container">
        <h1 className="contacts-title">📇 Your Contacts</h1>

        <div class="vikas">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search contacts..."
              value={search}
              onChange={(e) => {
                setPage(0);
                setSearch(e.target.value);
              }}
            />

          </div>
          <div className="export-controls">
            <button className="export-button" id="tableId" onClick={() => exportTableToExcel()}>
              Export
            </button>
          </div>
        </div>


        
        <div className="table-wrapper">
          <table className="contacts-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Links</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {contacts.length > 0 ? (
                contacts.map((contact) => (
                  <tr key={contact.id}>
                    <td className="name-cell">
                      <img
                        src={contact.picture || "/default-profile.png"}
                        alt={contact.name}
                      />
                      <div>
                        <div>{contact.name}</div>
                        <div className="email-text">{contact.email}</div>
                      </div>
                    </td>
                    {/* <td>
                      <FaPhone style={{ marginRight: "6px" }} />
                      {contact.phoneNumber || "N/A"}
                    </td> */}
                    <td
                      style={{
                        cursor: "pointer",
                        color: "#0072ff",
                      }}
                      onClick={() => {
                        const phoneNumber = contact.phoneNumber || "9876543210"; // fallback number
                        window.open(`tel:${phoneNumber}`);
                      }}
                    >
                      <FaPhone style={{ marginRight: "6px", color: "#0072ff" }} />
                      {contact.phoneNumber || "N/A"}
                    </td>

                    <td>
                      {contact.linkedInLink ? (
                        <a
                          href={contact.linkedInLink}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FaLink
                            style={{ color: "green", marginRight: "8px" }}
                          />
                          <FaLinkedin style={{ color: "#0072ff" }} />
                        </a>
                      ) : (
                        <span style={{ color: "#aaa" }}>No Link</span>
                      )}
                    </td>
                    <td>
                      <FaEye
                        style={{
                          color: "green",
                          cursor: "pointer",
                          marginRight: "8px",
                        }}
                        onClick={() => setOpenTermsId(contact.id)}
                      />

                      <FaPen
                        style={{
                          color: "blue",
                          cursor: "pointer",
                          marginRight: "8px",
                        }}
                        onClick={() => handleEdit(contact.id)}
                      />

                      <FaTrash
                        style={{ color: "red", cursor: "pointer" }}
                        onClick={() => handleDelete(contact.id)}
                      />

                      {openTermsId === contact.id && (
                        <TermsModal
                          contactId={contact.id}
                          onClose={() => setOpenTermsId(null)}
                        />

                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" style={{ textAlign: "center", color: "#999" }}>
                    No contacts found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* 🔄 Pagination */}
        <div className="pagination-container">
          <button
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
          >
            ◀ Prev
          </button>
          <span>
            Page {page + 1} of {totalPages}
          </span>
          <button
            disabled={page + 1 >= totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next ▶
          </button>
        </div>
      </div>
    </NavBar>
  );
}

export default Contacts;
