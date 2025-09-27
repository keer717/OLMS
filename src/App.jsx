import { useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [role, setRole] = useState(null);

  const handleLogin = (e) => {
    e.preventDefault();

    // Dummy login validation
    if (username === "admin" && password === "admin123") {
      setRole("admin");
      setError("");
    } else if (username === "user" && password === "user123") {
      setRole("user");
      setError("");
    } else {
      setError("Invalid username or password!");
    }
  };

  const handleLogout = () => {
    setRole(null);
    setUsername("");
    setPassword("");
  };

  // If logged in
  if (role) {
    return (
      <div className="app-container">
        <h1>Welcome, {role === "admin" ? "Admin" : "User"}!</h1>
        <p>
          {role === "admin"
            ? "You can manage books (add, edit, delete)."
            : "You can view and borrow books."}
        </p>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    );
  }

  // Login Page
  return (
    <div className="login-container">
      <h2>Library Management Login</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default App;
