import { useAuth } from "../hooks/UseAuth";
import { useNavigate } from "react-router-dom";

const Navbar = ({ darkMode, setDarkMode }: any) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();


  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "14px 24px",
        background: "#fff",
        borderBottom: "1px solid #eee",
      }}
    >
      <h2
        onClick={() => navigate("/projects")}
        style={{ color: "#e23744", cursor: "pointer", fontStyle: "italic", fontSize: 30 }}
      >
        Tomato 
      </h2>

      <div style={{marginLeft: "auto"}}>
        <span style={{ marginRight: 12 }}>{user?.name}</span>
        <button onClick={handleLogout}>Logout</button>
      </div>
      <button
  onClick={() => setDarkMode(!darkMode)}
  style={{
    marginLeft: 10,
    padding: "8px 21px",
    cursor: "pointer"
  }}
>
  {darkMode ? " Light" : " Dark"}
</button>
    </div>
  );
};

export default Navbar;