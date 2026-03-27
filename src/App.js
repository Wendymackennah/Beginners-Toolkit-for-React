import React, { useState } from "react";
import Greeting from "./Greeting";
import "./App.css";

function App() {
  const [name, setName] = useState("");

  return (
    <div className="container">
      <h1>React Interactive App 🚀</h1>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button>Greet Me</button>

      {name && <Greeting name={name} />}
    </div>
  );
}

export default App;