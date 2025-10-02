import React, { useState } from "react";
import "./App.css";

function App() {
 
  const [message, setMessage] = useState("");

  
  const [isActive, setIsActive] = useState(false);

  return (
    <div
      className={`background ${isActive ? "background-active" : ""}`}
      onClick={() => setIsActive(true)}
    >
      <h2>Click an emoji:</h2>

      {/* Emojis in a horizontal row */}
      <div className="emoji-row">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setMessage("You clicked smiling face");
          }}
        >
          😀
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            setMessage("You clicked laughing face");
          }}
        >
          😂
        </button>

        <button
          className={`picture ${isActive ? "picture-active" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            setMessage("You clicked cool face");
          }}
        >
          😎
        </button>
      </div>

      {/* Display message */}
      {message && <p>{message}</p>}
    </div>
  );
}

export default App;


