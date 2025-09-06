import { useState, useEffect } from "react";

// 1️⃣ Auto Counter Component
function AutoCounter() {
  const [count, setCount] = useState(0);
  const [color, setColor] = useState("black");

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => prev + 1);

      // Change color randomly every second
      const colors = ["red", "blue", "green", "purple", "orange"];
      setColor(colors[Math.floor(Math.random() * colors.length)]);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ padding: "20px", border: "2px solid #ccc", borderRadius: "10px", marginBottom: "20px" }}>
      <h2>⏳ Auto Counter</h2>
      <p style={{ fontSize: "2rem", color }}>{count}</p>
      <button onClick={() => setCount(0)} style={{ padding: "10px 20px", cursor: "pointer" }}>Reset</button>
    </div>
  );
}

// 2️⃣ Dark Mode Toggle Component
function DarkModeApp() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("darkMode");
    if (savedTheme === "true") setDark(true);
  }, []);

  useEffect(() => {
    localStorage.setItem("darkMode", dark);
  }, [dark]);

  return (
    <div
      style={{
        backgroundColor: dark ? "#222" : "#f0f0f0",
        color: dark ? "#fff" : "#333",
        minHeight: "200px",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "20px",
        transition: "all 0.5s ease",
      }}
    >
      <h2>{dark ? "🌙 Dark Mode" : "☀️ Light Mode"}</h2>
      <button
        onClick={() => setDark(!dark)}
        style={{
          padding: "10px 20px",
          marginTop: "10px",
          cursor: "pointer",
          backgroundColor: dark ? "#555" : "#ddd",
          border: "none",
          borderRadius: "5px",
        }}
      >
        Toggle Mode
      </button>
    </div>
  );
}

// 3️⃣ Window Resize Tracker Component
function ResizeTracker() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div style={{ padding: "20px", border: "2px solid #ccc", borderRadius: "10px" }}>
      <h2>📏 Window Size Tracker</h2>
      <p>Width: <span style={{ color: "blue" }}>{size.width}px</span></p>
      <p>Height: <span style={{ color: "green" }}>{size.height}px</span></p>
    </div>
  );
}

// 🔹 Main App Component
function App() {
  const [page, setPage] = useState("counter");

  const buttonStyle = {
    padding: "10px 15px",
    margin: "0 5px",
    cursor: "pointer",
    borderRadius: "5px",
    border: "1px solid #ccc",
    backgroundColor: "#eee",
  };

  return (
    <div style={{ textAlign: "center", padding: "20px", fontFamily: "Arial" }}>
      <h1 style={{ color: "#ff6347" }}>🎯 useEffect Practice Projects</h1>

      {/* Navigation */}
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setPage("counter")} style={buttonStyle}>Auto Counter</button>
        <button onClick={() => setPage("darkmode")} style={buttonStyle}>Dark Mode</button>
        <button onClick={() => setPage("resize")} style={buttonStyle}>Resize Tracker</button>
      </div>

      {/* Render based on selected page */}
      {page === "counter" && <AutoCounter />}
      {page === "darkmode" && <DarkModeApp />}
      {page === "resize" && <ResizeTracker />}
    </div>
  );
}

export default App;
