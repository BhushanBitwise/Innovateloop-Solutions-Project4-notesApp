import { useEffect, useState } from "react";
import axios from "../api/axios";
import Navbar from "../components/Navbar";
import NoteForm from "../components/NoteForm";
import NoteCard from "../components/NoteCard";
import SearchBar from "../components/SearchBar";

export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");

  const fetchNotes = async () => {
    const { data } = await axios.get("/notes");
    setNotes(data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const filtered = notes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  const pinned = filtered.filter((n) => n.pinned);
  const others = filtered.filter((n) => !n.pinned);

  return (
    <div>
      <Navbar />
      <div className="max-w-6xl mx-auto p-4">
        <SearchBar search={search} setSearch={setSearch} />
        <NoteForm refresh={fetchNotes} />

        <h2 className="text-xl font-bold mt-6 mb-2">Pinned</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {pinned.map((note) => (
            <NoteCard key={note._id} note={note} refresh={fetchNotes} />
          ))}
        </div>

        <h2 className="text-xl font-bold mt-6 mb-2">Others</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {others.map((note) => (
            <NoteCard key={note._id} note={note} refresh={fetchNotes} />
          ))}
        </div>
      </div>
    </div>
  );
}
