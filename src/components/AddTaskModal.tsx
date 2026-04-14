import { useState } from "react";
import api from "../api/axios";

const AddTaskModal = ({ projectId, onClose, refetch }: any) => {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("todo");
const [error, setError] = useState("");
  const handleSubmit = async () => {
  try {
    
    if (!title.trim()) {
      setError("Please enter dish name");
      return;
    }

    setError(""); // clear error

    await api.post("/tasks", {
      title,
      status,
      project_id: projectId,
      priority: "medium",
    });

    refetch();
    onClose();
  } catch (err) {
    alert("Failed to create task");
  }
};

 return (
  <div
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(0,0,0,0.3)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <div
      style={{
        background: "#fff",
        padding: 20,
        borderRadius: 12,
        width: 300,
      }}
    >
      <h3>Add Order</h3>

      <input
        placeholder="Dish name"
        value={title}
        // onChange={(e) => setTitle(e.target.value)}
        onChange={(e) => {
  setTitle(e.target.value);
  if (error) setError("");
}}
        style={{ width: "100%", marginBottom: 0 }}
      />
      {error && (
  <p style={{ color: "red", fontSize: 12 }}>
    {error}
  </p>
)}

      <select
        onChange={(e) => setStatus(e.target.value)}
        style={{ width: "100%", marginBottom: 10 }}
      >
        <option value="todo">Pending</option>
        <option value="in_progress">Preparing</option>
        <option value="done">Delivered</option>
      </select>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button onClick={handleSubmit}>Create</button>
        <button onClick={onClose} style={{ background: "#ccc", color: "#000" }}>
          Cancel
        </button>
      </div>
    </div>
  </div>
);
};

export default AddTaskModal;