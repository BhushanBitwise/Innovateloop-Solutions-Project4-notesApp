import { useState } from "react";
import axios from "../api/axios";

export default function NoteForm({ refresh }) {
  const [note, setNote] = useState({
    title: "",
    content: "",
    color: "bg-white",
  });

  const colors = [
    "bg-white",
    "bg-yellow-200",
    "bg-green-200",
    "bg-blue-200",
    "bg-pink-200",
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("/notes", note);
    setNote({ title: "", content: "", color: "bg-white" });
    refresh();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-xl shadow"
    >
      <input
        placeholder="Title"
        className="w-full p-2 mb-2 border rounded"
        value={note.title}
        onChange={(e) =>
          setNote({ ...note, title: e.target.value })
        }
      />

      <textarea
        placeholder="Content"
        className="w-full p-2 mb-2 border rounded"
        value={note.content}
        onChange={(e) =>
          setNote({ ...note, content: e.target.value })
        }
      />

      <div className="flex gap-2 mb-3">
        {colors.map((c) => (
          <div
            key={c}
            onClick={() => setNote({ ...note, color: c })}
            className={`${c} w-6 h-6 rounded-full cursor-pointer border`}
          />
        ))}
      </div>

      <button className="bg-indigo-600 text-white px-4 py-2 rounded">
        Add Note
      </button>
    </form>
  );
}
