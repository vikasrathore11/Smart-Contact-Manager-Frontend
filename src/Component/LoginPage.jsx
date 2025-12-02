import { useState } from "react";
import "../Style/loginPage.css"
import { useNavigate } from "react-router-dom";

function LoginPage({ setIsLoggedIn }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();  

    try {
      const url = `${import.meta.env.VITE_API_BASE_URL}/authenticate`; 
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded", 
        },
        body: new URLSearchParams({
          email: email,
          password: password,
        }),
        credentials: "include", 
      });

      if (response.ok) {
        alert("Login Successful ");
          setIsLoggedIn(true);
        navigate("/dashboard")

      
      } else {
        const data = await response.json();
        setMessage(data.error || "Login failed ");
      }
    } catch (error) {
      console.error("Error:", error);
      setMessage("Something went wrong. Try again!");
    }
  };

  const handleOAuth = (provider) => {
    const url = `${import.meta.env.VITE_API_BASE_URL}/oauth2/authorization/${provider}`;
    window.location.href = url; 
  
  };

  return (


   <div className="login-page">
   <main className="card" role="main">
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="example@mail.com"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Enter password"
            required
          />
        </div>

        <div className="actions">
          <button type="submit">Login</button>
        </div>

        <div className="oauth-section">
          <p className="or">OR</p>

          <div className="oauth-buttons">
            <button
              type="button"
              className="oauth-btn google"
              onClick={() => handleOAuth("google")}
            >
              <img
                src="https://tse3.mm.bing.net/th/id/OIP.JflGW8e1fT4_ttSuFTQXJwHaHj?pid=Api&P=0&h=220"
                alt="Google Logo"
                style={{ width: "20px", height: "20px", marginRight: "8px" }}
              />
              Continue with Google
            </button>

            <button
              type="button"
              className="oauth-btn github"
              onClick={() => handleOAuth("github")}
            >
              <img
                src="https://tse4.mm.bing.net/th/id/OIP.qvoje5-hXv7qK_lX4xHxeQHaHa?pid=Api&P=0&h=220"
                alt="GitHub Logo"
                style={{ width: "20px", height: "20px", marginRight: "8px" }}
              />
              Continue with GitHub
            </button>
          </div>

        </div>
        {message && (
          <p style={{ marginTop: "12px", color: "red", textAlign: "center" }}>
            {message}
          </p>
        )}
      </form>
    </main>
</div>

  );
}

export default LoginPage;