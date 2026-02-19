import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { logout } = useContext(AuthContext);

  return (
    <div className="bg-white shadow p-4 flex justify-between">
      <h1 className="text-2xl font-bold text-indigo-600">
        Notes App
      </h1>
      <button
        onClick={() => {
          logout();
          window.location.reload();
        }}
        className="bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
}
