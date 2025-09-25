import React, { useState } from "react";
import Register from "./componets/Register";

import Login from "./componets/login";
import Dashboard from "./componets/Dashboard";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [showRegister, setShowRegister] = useState(false);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      {/* <h1>React Auth + CRUD Example</h1> */}
      {!isLoggedIn ? (
        showRegister ? (
          <Register switchToLogin={() => setShowRegister(false)} />
        ) : (
          <Login 
            setIsLoggedIn={setIsLoggedIn} 
            switchToRegister={() => setShowRegister(true)} 
          />
        )
      ) : (
        <Dashboard setIsLoggedIn={setIsLoggedIn} />
      )}
    </div>
  );
}
