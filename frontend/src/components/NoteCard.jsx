import axios from "../api/axios";

export default function NoteCard({ note, refresh }) {
  const togglePin = async () => {
    await axios.put(`/notes/${note._id}`, {
      pinned: !note.pinned,
    });
    refresh();
  };

  const deleteNote = async () => {
    await axios.delete(`/notes/${note._id}`);
    refresh();
  };

  return (
    <div
      className={`${note.color} p-4 rounded-xl shadow relative`}
    >
      <h3 className="font-bold text-lg">{note.title}</h3>
      <p className="text-sm mt-2">{note.content}</p>

      <div className="flex justify-between mt-4">
        <button
          onClick={togglePin}
          className="text-sm text-indigo-600"
        >
          {note.pinned ? "Unpin" : "Pin"}
        </button>

        <button
          onClick={deleteNote}
          className="text-sm text-red-500"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
