// import React, { useState } from "react";
// import "../Style/SignUpPage.css";
// import { useNavigate } from "react-router-dom";

// export default function SignUpPage({ setIsLoggedIn }) {
//   const [name, setName] = useState("");
//   const [email, setUserEmail] = useState("");
//   const [password, setUserPassword] = useState("");
//   const [phoneNumber, setUserMob] = useState("");
//   const [about, setAbout] = useState("");
//   const [message, setMessage] = useState("");

//    const navigate = useNavigate();
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/register`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ name, email, phoneNumber, password, about }),
//         credentials: "include", 
//       });

//       // if (response.ok) {
//       //   setMessage(""); 
//       //   const dashboardRes = await fetch(`${import.meta.env.VITE_API_BASE_URL}/user/dashboard`, {
//       //     method: "GET",
//       //     credentials: "include", 
//       //   });
//       //     setIsLoggedIn(true);
//       //   navigate("/dashboard")

//       //   if (dashboardRes.ok) {
//       //     const text = await dashboardRes.text();
//       //     console.log(text);
          
//       //     setMessage(text); 
//       //   } else {
//       //     setMessage("Signup successful, but failed to load dashboard");
//       //   }
//       // } 
//       // else {
//         const data = await response.json().catch(() => ({}));

//         if (data && typeof data === "object" && !Array.isArray(data)) {
//           const messages = Object.values(data);
//           setMessage(messages.join(", "));
//         } else if (data.errors && Array.isArray(data.errors)) {
//           setMessage(data.errors.join(", "));
//         } else if (data.message) {
//           setMessage(data.message);
//         } else {
//           setMessage("Registration failed ");
//         }
//       // }
//     } catch (error) {
//       console.error("Error creating user:", error);
//       setMessage("Something went wrong, please try again!");
//     }
//   };

//   return (
//     <div className="page-wrap">
//       <form className="card" onSubmit={handleSubmit} noValidate>
//         <div className="card-top-bar" />
//         <h2 className="title">Signup Here</h2>
//         <p className="subtitle">Start managing contacts on cloud ...</p>

//         {message && (
//           <p style={{ marginTop: "12px", color: "red", textAlign: "center" }}>
//             {message}
//           </p>
//         )}

//         <label className="label">Name</label>
//         <input
//           name="name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           className="input"
//           placeholder="Enter here"
//         />

//         <label className="label">Email</label>
//         <input
//           name="email"
//           type="email"
//           value={email}
//           onChange={(e) => setUserEmail(e.target.value)}
//           className="input"
//           placeholder="name@flowbite.com"
//         />

//         <label className="label">New Password</label>
//         <input
//           name="password"
//           type="password"
//           value={password}
//           onChange={(e) => setUserPassword(e.target.value)}
//           className="input"
//         />

//         <label className="label">Contact Number</label>
//         <input
//           name="phone"
//           value={phoneNumber}
//           onChange={(e) => setUserMob(e.target.value)}
//           className="input"
//         />

//         <label className="label">Write something about yourself</label>
//         <textarea
//           name="about"
//           value={about}
//           onChange={(e) => setAbout(e.target.value)}
//           className="textarea"
//           placeholder="Write here..."
//         />

//         <div className="button-wrap">
//           <button className="btn" type="submit">
//             Signup
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }


import React, { useState } from "react";
import "../Style/SignUpPage.css";
import { useNavigate } from "react-router-dom";

export default function SignUpPage({ setIsLoggedIn }) {
  const [name, setName] = useState("");
  const [email, setUserEmail] = useState("");
  const [password, setUserPassword] = useState("");
  const [phoneNumber, setUserMob] = useState("");
  const [about, setAbout] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("Processing...");

    try {
      // ✅ 1️⃣ Signup Request
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phoneNumber, password, about }),
        credentials: "include",
      });

      if (response.ok) {
        // ✅ 2️⃣ Auto-login immediately after successful signup
        const loginResponse = await fetch(`${import.meta.env.VITE_API_BASE_URL}/authenticate`, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            email,
            password,
          }),
          credentials: "include",
        });

        if (loginResponse.ok) {
          setIsLoggedIn(true);
          setMessage("Signup successful! Redirecting to dashboard...");
          setTimeout(() => navigate("/dashboard"), 800);
        } else {
          setMessage("Signup successful, but login failed. Please login manually.");
        }
      } else {
        // ❌ Handle backend validation errors
        const data = await response.json().catch(() => ({}));

        if (data && typeof data === "object" && !Array.isArray(data)) {
          const messages = Object.values(data);
          setMessage(messages.join(", "));
        } else if (data.errors && Array.isArray(data.errors)) {
          setMessage(data.errors.join(", "));
        } else if (data.message) {
          setMessage(data.message);
        } else {
          setMessage("Registration failed. Please try again.");
        }
      }
    } catch (error) {
      console.error("Error creating user:", error);
      setMessage("Something went wrong, please try again!");
    }
  };

  return (
    <div className="page-wrap">
      <form className="card" onSubmit={handleSubmit} noValidate>
        <div className="card-top-bar" />
        <h2 className="title">Signup Here</h2>
        <p className="subtitle">Start managing contacts on cloud ...</p>

        {message && (
          <p style={{ marginTop: "12px", color: "red", textAlign: "center" }}>
            {message}
          </p>
        )}

        <label className="label">Name</label>
        <input
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input"
          placeholder="Enter here"
          required
        />

        <label className="label">Email</label>
        <input
          name="email"
          type="email"
          value={email}
          onChange={(e) => setUserEmail(e.target.value)}
          className="input"
          placeholder="name@flowbite.com"
          required
        />

        <label className="label">New Password</label>
        <input
          name="password"
          type="password"
          value={password}
          onChange={(e) => setUserPassword(e.target.value)}
          className="input"
          required
        />

        <label className="label">Contact Number</label>
        <input
          name="phone"
          value={phoneNumber}
          onChange={(e) => setUserMob(e.target.value)}
          className="input"
        />

        <label className="label">Write something about yourself</label>
        <textarea
          name="about"
          value={about}
          onChange={(e) => setAbout(e.target.value)}
          className="textarea"
          placeholder="Write here..."
        />

        <div className="button-wrap">
          <button className="btn" type="submit">
            Signup
          </button>
        </div>
      </form>
    </div>
  );
}

