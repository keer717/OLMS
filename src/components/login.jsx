import { useState } from "react";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const books = [
    { id: 1, title: "Introduction to Algorithms", author: "Thomas H. Cormen", available: true },
    { id: 2, title: "Clean Code", author: "Robert C. Martin", available: false },
    { id: 3, title: "Artificial Intelligence: A Modern Approach", author: "Stuart Russell, Peter Norvig", available: true },
  ];

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <div className="app">
      {!isLoggedIn ? (
        <div className="login-container">
          <h2>Library Login</h2>
          <input type="text" placeholder="Enter Username" />
          <input type="password" placeholder="Enter Password" />
          <button onClick={handleLogin}>Login</button>
        </div>
      ) : (
        <div className="app-container">
          <h1>📚 Welcome to the Library</h1>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>

          <h2>Available Books</h2>
          <div className="books-list">
            {books.map((book) => (
              <div key={book.id} className="book-card">
                <h3>{book.title}</h3>
                <p><strong>Author:</strong> {book.author}</p>
                <p>
                  <strong>Status:</strong>{" "}
                  {book.available ? (
                    <span className="available">Available</span>
                  ) : (
                    <span className="not-available">Not Available</span>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
