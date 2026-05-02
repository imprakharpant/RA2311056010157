import { useEffect, useMemo, useState } from "react";

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJwcDE4NzVAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwMzU0OCwiaWF0IjoxNzc3NzAyNjQ4LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiODI2YzNjMTktMDJjMC00M2FhLWJiOWItNDIwNThlZjQ2Yjk3IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoicHJha2hhciBwYW50Iiwic3ViIjoiOGZjOGMyMGItM2FlMS00ZmRiLTk1NzgtNWQ5NTQ1MWRhYWNiIn0sImVtYWlsIjoicHAxODc1QHNybWlzdC5lZHUuaW4iLCJuYW1lIjoicHJha2hhciBwYW50Iiwicm9sbE5vIjoicmEyMzExMDU2MDEwMTU3IiwiYWNjZXNzQ29kZSI6IlFrYnB4SCIsImNsaWVudElEIjoiOGZjOGMyMGItM2FlMS00ZmRiLTk1NzgtNWQ5NTQ1MWRhYWNiIiwiY2xpZW50U2VjcmV0IjoiRWthaGZ0WWZqUHFTVHFodSJ9.9bs71LTaNUDkDm2gPGWh3u2lPjCAIg0oqrDZoxd8yVs";

const weights = {
  Placement: 3,
  Result: 2,
  Event: 1
};

function App() {
  const [notifications, setNotifications] = useState([]);
  const [selectedType, setSelectedType] = useState("All");
  const [readItems, setReadItems] = useState([]);

  useEffect(() => {
    async function fetchNotifications() {
      try {
        const response = await fetch("http://20.207.122.201/evaluation-service/notifications", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await response.json();
        console.log(data);

        setNotifications(data.notifications || []);
      } catch (error) {
        console.log("Fetch failed:", error);
        setNotifications([]);
      }
    }

    fetchNotifications();
  }, []);

  const sortedNotifications = useMemo(() => {
    return [...notifications].sort((a, b) => {
      const weightDiff = weights[b.Type] - weights[a.Type];

      if (weightDiff !== 0) {
        return weightDiff;
      }

      return new Date(b.Timestamp) - new Date(a.Timestamp);
    });
  }, [notifications]);

  const filteredNotifications =
    selectedType === "All"
      ? sortedNotifications
      : sortedNotifications.filter((item) => item.Type === selectedType);

  const priorityNotifications = filteredNotifications.slice(0, 5);

  function toggleRead(id) {
    setReadItems((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  }

  return (
    <div className="page">
      <header className="topbar">
        <div>
          <h1>Notifications</h1>
          <p>Priority inbox for important updates</p>
        </div>

        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Placement">Placement</option>
          <option value="Result">Result</option>
          <option value="Event">Event</option>
        </select>
      </header>

      <section className="section">
        <div className="section-head">
          <h2>Priority Inbox</h2>
          <span>{priorityNotifications.length} items</span>
        </div>

        <div className="grid">
          {priorityNotifications.map((item) => (
            <div
              key={item.ID}
              className={`card ${readItems.includes(item.ID) ? "read" : ""}`}
            >
              <div className="card-top">
                <span className={`badge ${item.Type.toLowerCase()}`}>
                  {item.Type}
                </span>

                <button onClick={() => toggleRead(item.ID)}>
                  {readItems.includes(item.ID) ? "Unread" : "Mark Read"}
                </button>
              </div>

              <h3>{item.Message}</h3>
              <p>{item.Timestamp}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>All Notifications</h2>
          <span>{filteredNotifications.length} items</span>
        </div>

        <div className="list">
          {filteredNotifications.map((item) => (
            <div
              key={item.ID}
              className={`list-item ${readItems.includes(item.ID) ? "read" : ""}`}
            >
              <div>
                <span className={`badge ${item.Type.toLowerCase()}`}>
                  {item.Type}
                </span>
                <h4>{item.Message}</h4>
                <p>{item.Timestamp}</p>
              </div>

              <button onClick={() => toggleRead(item.ID)}>
                {readItems.includes(item.ID) ? "Unread" : "Read"}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;