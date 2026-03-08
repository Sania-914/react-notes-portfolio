import { useState } from "react";

function NoteCard({ note, deleteNote, pinNote, editNote }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(note.text);

  const saveEdit = () => {
    editNote(note.id, editText);
    setIsEditing(false);
  };

  return (
    <div
      className="p-4 rounded-xl shadow-md hover:shadow-xl transition duration-200 relative break-inside-avoid"
      style={{ backgroundColor: note.color }}
    >
      {/* Pin */}
      <button
        onClick={() => pinNote(note.id)}
        className="absolute top-2 right-2 text-lg"
      >
        {note.pinned ? "📌" : "📍"}
      </button>

      {/* Edit / View */}
      {isEditing ? (
        <div className="flex flex-col gap-2">
          <textarea
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="p-2 rounded-md border outline-none"
          />
          <div className="flex gap-2">
            <button
              onClick={saveEdit}
              className="bg-green-400 px-2 py-1 rounded-md text-white hover:bg-green-500"
            >
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-400 px-2 py-1 rounded-md text-white hover:bg-gray-500"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <p className="mb-4">{note.text}</p>
      )}

      {/* Delete / Edit Buttons */}
      {!isEditing && (
        <div className="flex gap-2">
          <button
            onClick={() => setIsEditing(true)}
            className="text-blue-500 text-sm"
          >
            Edit
          </button>
          <button
            onClick={() => deleteNote(note.id)}
            className="text-red-500 text-sm"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}

export default NoteCard;