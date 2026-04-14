import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";

const Projects = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [name, setName] = useState("");

  // ONLY HOOKS HERE
  const { data, isLoading, error } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const res = await api.get("/projects");
      return res.data;
    },
  });
const [items, setItems] = useState<any[]>([]);

useEffect(() => {
  if (data) setItems(data);
}, [data]);

const handleDragStart = (e: any, index: number) => {
  e.dataTransfer.setData("dragIndex", index);
};

const handleDrop = (e: any, index: number) => {
  const dragIndex = e.dataTransfer.getData("dragIndex");

  const updated = [...items];
  const draggedItem = updated[dragIndex];

  updated.splice(dragIndex, 1);
  updated.splice(index, 0, draggedItem);

  setItems(updated);
};

const deleteProject = useMutation({
  mutationFn: async (id: number) => {
    return await api.delete(`/projects/${id}`);
  },
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["projects"] });
  },
});

  const createProject = useMutation({
    mutationFn: async () => {
      return await api.post("/projects", {
        name,
        description: "New project",
        owner_id: "1",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      setName("");
    },
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error</div>;

  return (
    <>
      {/* <Navbar /> */}

      <div style={{ maxWidth: 800, margin: "0 auto", padding: 20 }}>
        <h2 style={{ color: "#e23744" }}>Restaurants</h2>

        {/* CREATE */}
        <div style={{ marginBottom: 20 }}>
          <input
            placeholder="New restaurant name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <button
            onClick={() => {
              if (!name) return alert("Enter name");
              createProject.mutate();
            }}
            style={{ marginLeft: 10 }}
          >
            Add
          </button>
        </div>

        {/* LIST */}
        {/* {data.map((project: any) => (
          <div
            key={project.id}
            onClick={() => navigate(`/projects/${project.id}`)}
            style={{
              border: "1px solid #eee",
              padding: 16,
              marginBottom: 12,
              borderRadius: 12,
              background: "#fff",
              cursor: "pointer",
            }}
          >
            <h3 style={{ margin: 0, color: "#e23744" }}>
              {project.name}
            </h3>
            <p>{project.description}</p>
          </div>
        ))} */}

        {items.map((project: any, index: number) => (
  <div
    key={project.id}
    draggable
    onDragStart={(e) => handleDragStart(e, index)}
    onDragOver={(e) => e.preventDefault()}
    onDrop={(e) => handleDrop(e, index)}
    onClick={() => navigate(`/projects/${project.id}`)}
    style={{
      border: "1px solid #eee",
      padding: 16,
      marginBottom: 12,
      borderRadius: 12,
      background: "#fff",
      cursor: "grab",
    }}
  >
    <h3 style={{ margin: 0, color: "#e23744" }}>
      {project.name}
    </h3>
    <p>{project.description}</p>
    <button
      onClick={(e) => {
        e.stopPropagation();
        if (!window.confirm("Delete this restaurant?")) return;
        deleteProject.mutate(project.id);
      }}
      style={{
        background: "#e23744",
        color: "#fff",
        border: "none",
        padding: "6px 10px",
        borderRadius: 6,
        cursor: "pointer",
        fontSize: 12,
      }}
    >
      Delete
    </button>
  </div>
))}

      </div>
    </>
  );
};

export default Projects;