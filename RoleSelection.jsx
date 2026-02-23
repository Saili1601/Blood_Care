import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const RoleSelection = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const setRole = (role) => {
    const updated = { ...user, role };
    // update "db"
    const users = JSON.parse(localStorage.getItem("users") || "[]").map((u) =>
      u.id === user.id ? updated : u
    );
    localStorage.setItem("users", JSON.stringify(users));

    login(updated); // update context
    navigate(role === "donor" ? "/donor" : "/recipient");
  };

  return (
    <div className="text-center">
      <h2>Welcome, {user.name}</h2>
      <p>How would you like to use this platform?</p>
      <button className="btn btn-danger m-2" onClick={() => setRole("donor")}>
        I want to Donate Blood
      </button>
      <button
        className="btn btn-outline-danger m-2"
        onClick={() => setRole("recipient")}
      >
        I need Blood
      </button>
    </div>
  );
};

export default RoleSelection;
