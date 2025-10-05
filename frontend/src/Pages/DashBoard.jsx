import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../API/axios"; // make sure this matches your axios instance

export default function Dashboard() {
  const [tickets, setTickets] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTickets = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login"); // redirect if not logged in
        return;
      }

      try {
        const res = await api.get("/tickets", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setTickets(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch tickets. Please login again.");
        localStorage.removeItem("token");
        navigate("/login");
      }
    };

    fetchTickets();
  }, [navigate]);

  return (
    <div>
      <h2>Dashboard</h2>
      {tickets.length === 0 ? (
        <p>No tickets found.</p>
      ) : (
        tickets.map((ticket) => (
          <div key={ticket.id} style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}>
            <h3>{ticket.title}</h3>
            <p>{ticket.description}</p>
          </div>
        ))
      )}
    </div>
  );
}

