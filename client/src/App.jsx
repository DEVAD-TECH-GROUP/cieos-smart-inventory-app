import { useEffect, useState } from "react";
import api from "./services/api";

function App() {
  const [status, setStatus] = useState("Checking connection...");
  const [database, setDatabase] = useState("Checking...");

  useEffect(() => {
    const checkConnection = async () => {
      try {
        const response = await api.get("/health");

        setStatus(response.data.data.server);
        setDatabase(response.data.data.database);
      } catch (error) {
        console.error("API connection failed:", error.message);

        setStatus("offline");
        setDatabase("unavailable");
      }
    };

    checkConnection();
  }, []);

  return (
    <main
      style={{
        fontFamily: "Arial, sans-serif",
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#f4f6f9",
      }}
    >
      <section
        style={{
          background: "#ffffff",
          padding: "40px",
          borderRadius: "12px",
          textAlign: "center",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        }}
      >
        <h1>Smart Inventory</h1>

        <p>Frontend Application</p>

        <p>
          Server: <strong>{status}</strong>
        </p>

        <p>
          Database: <strong>{database}</strong>
        </p>

        <p>API: {import.meta.env.VITE_API_URL}</p>
      </section>
    </main>
  );
}

export default App;
