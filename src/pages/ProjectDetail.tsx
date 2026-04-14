import { useParams } from "react-router-dom";
import {
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import api from "../api/axios";
import { useState } from "react";
import Navbar from "../components/Navbar";
import AddTaskModal from "../components/AddTaskModal";
import { useMutation } from "@tanstack/react-query";

const ProjectDetail = () => {
  const { id } = useParams();
  const [filter, setFilter] = useState("all");
  const [showModal, setShowModal] = useState(false);

  const queryClient = useQueryClient();
const deleteTask = useMutation({
  mutationFn: async (taskId: any) => {
    return await api.delete(`/tasks/${taskId}`);
  },
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["project", id] });
  },
});

const handleDelete = (taskId: any) => {
  if (!window.confirm("Delete this order?")) return;
  deleteTask.mutate(taskId);
};
  const { data, isLoading, error } = useQuery({
    queryKey: ["project", id],
    queryFn: async () => {
      const projectRes = await api.get(`/projects/${id}`);
      const tasksRes = await api.get(`/tasks?project_id=${id}`);
     
      return {
        ...projectRes.data,
        tasks: tasksRes.data,
      };
    },
  });

  const refetch = () => {
    queryClient.invalidateQueries({ queryKey: ["project", id] });
  };

  if (isLoading) {
    return (
      <>
        <Navbar />
        <div style={{ padding: 20 }}>Loading orders...</div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <div style={{ padding: 20 }}>Error loading project</div>
      </>
    );
  }

  const filteredTasks =
    filter === "all"
      ? data.tasks
      : data.tasks.filter((task: any) => task.status === filter);

  return (
    <>
      {/* <Navbar /> */}

      <div style={{ padding: 20 }}>
        <h2>{data.name}</h2>

        {/* Top Controls */}
        <div style={{ marginBottom: 20 }}>
          <button onClick={() => setShowModal(true)}>
            + Add Order
          </button>

          <select
            style={{ marginLeft: 10 }}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All</option>
            <option value="todo">Pending</option>
            <option value="in_progress">Preparing</option>
            <option value="done">Delivered</option>
          </select>
        </div>

        {/* Empty State */}
        {!filteredTasks.length && (
          <p>No orders yet</p>
        )}

        {/* Task List */}
        {filteredTasks.map((task: any) => (
  <div
  key={task.id}
  style={{
    border: "1px solid #eee",
    padding: 14,
    marginBottom: 12,
    borderRadius: 12,
    background: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  }}
>
  <p style={{ margin: 0 }}>{task.title}</p>

  <div>
    <span
      style={{
        fontSize: 12,
        padding: "5px 10px",
        borderRadius: 20,
        background:
          task.status === "done"
            ? "#d4edda"
            : task.status === "in_progress"
            ? "#fff3cd"
            : "#f8d7da",
      }}
    >
      {task.status}
    </span>

    <button
      onClick={() => handleDelete(task.id)}
      style={{
         background: "#e23744",
        color: "#fff",
        border: "none",
        padding: "6px 10px",
        borderRadius: 6,
        cursor: "pointer",
        fontSize: 12,
        marginLeft: 12,
      }}
    >
      Delete
    </button>
  </div>
</div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <AddTaskModal
          projectId={id}
          onClose={() => setShowModal(false)}
          refetch={refetch}
        />
      )}
    </>
  );
};

export default ProjectDetail;