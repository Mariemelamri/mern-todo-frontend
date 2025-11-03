import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");

  // 🟢 Remplace par ton URL Render backend
  const API_URL = "https://mern-todo-backend-e3ap.onrender.com/api/tasks";

  // Charger les tâches depuis le backend
  useEffect(() => {
    axios
      .get(API_URL)
      .then((res) => setTasks(res.data))
      .catch((err) => console.error("Erreur chargement tâches:", err));
  }, []);

  // Ajouter une tâche
  const addTask = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      const res = await axios.post(API_URL, { text });
      setTasks([...tasks, res.data]);
      setText("");
    } catch (err) {
      console.error("Erreur ajout tâche:", err);
    }
  };

  // Supprimer une tâche
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Erreur suppression tâche:", err);
    }
  };

  // Basculer le statut (terminée ou non)
  const toggleTask = async (id) => {
    try {
      const res = await axios.put(`${API_URL}/${id}`);
      setTasks(tasks.map((t) => (t._id === id ? res.data : t)));
    } catch (err) {
      console.error("Erreur mise à jour tâche:", err);
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "50px auto", textAlign: "center" }}>
      <h1>📝 To-Do List (MERN)</h1>
      <form onSubmit={addTask}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Nouvelle tâche..."
          style={{ padding: "8px", width: "70%" }}
        />
        <button type="submit" style={{ padding: "8px 15px", marginLeft: "5px" }}>
          Ajouter
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {tasks.map((t) => (
          <li
            key={t._id}
            style={{
              background: "#f0f0f0",
              marginBottom: "8px",
              padding: "8px 12px",
              display: "flex",
              justifyContent: "space-between",
              borderRadius: "5px",
            }}
          >
            <span
              onClick={() => toggleTask(t._id)}
              style={{
                cursor: "pointer",
                textDecoration: t.done ? "line-through" : "none",
              }}
            >
              {t.text}
            </span>
            <button onClick={() => deleteTask(t._id)}>🗑️</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
