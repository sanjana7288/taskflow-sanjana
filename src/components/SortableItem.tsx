import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useNavigate } from "react-router-dom";

const SortableItem = ({ project }: any) => {
  const navigate = useNavigate();

  //HOOK INSIDE COMPONENT
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: String(project.id) });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    border: "1px solid #eee",
    padding: 16,
    marginBottom: 16,
    borderRadius: 14,
    background: "#fff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
    cursor: "grab",
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <h3
        onClick={() => navigate(`/projects/${project.id}`)}
        style={{ margin: 0, color: "#e23744", cursor: "pointer" }}
      >
        {project.name}
      </h3>
      <p>{project.description}</p>
    </div>
  );
};

export default SortableItem;