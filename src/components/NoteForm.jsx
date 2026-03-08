import { useState } from "react";

function NoteForm({ addNote }) {
  const [text, setText] = useState("");
  const [color, setColor] = useState("#fef3c7"); // default yellow

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addNote(text, color);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-3 mb-3">
        <input
          type="text"
          placeholder="Write a note..."
          className="flex-1 p-3 rounded-lg border outline-none focus:ring-2 focus:ring-yellow-400 dark:bg-gray-700 dark:text-white"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          type="submit"
          className="bg-yellow-400 px-4 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition"
        >
          Add
        </button>
      </div>
      <div className="flex gap-2">
        {["#fef3c7", "#bbf7d0", "#bfdbfe", "#fbcfe8"].map((c) => (
          <button
            type="button"
            key={c}
            onClick={() => setColor(c)}
            className={`w-6 h-6 rounded-full border ${color === c ? "ring-2 ring-offset-1" : ""}`}
            style={{ backgroundColor: c }}
          ></button>
        ))}
      </div>
    </form>
  );
}

export default NoteForm;