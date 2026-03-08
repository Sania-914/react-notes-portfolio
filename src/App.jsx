import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

function App() {
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  // Load notes from localStorage
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Add Note
  const addNote = (text, color) => {
    const newNote = {
      id: Date.now(),
      text,
      color,
      pinned: false,
    };
    setNotes([newNote, ...notes]);
  };

  // Delete Note
  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  // Pin Note
  const pinNote = (id) => {
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, pinned: !note.pinned } : note
      )
    );
  };

  // Edit Note
  const editNote = (id, newText) => {
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, text: newText } : note
      )
    );
  };

  // Filter & sort pinned first
  const filteredNotes = notes
    .filter((note) =>
      note.text.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => b.pinned - a.pinned);

  return (
    <div className={darkMode ? "dark min-h-screen bg-gray-900" : "min-h-screen bg-gray-100"}>
      <Navbar search={search} setSearch={setSearch} darkMode={darkMode} setDarkMode={setDarkMode} />
      <div className="max-w-4xl mx-auto p-6">
        <NoteForm addNote={addNote} />
        <NoteList notes={filteredNotes} deleteNote={deleteNote} pinNote={pinNote} editNote={editNote} />
      </div>
    </div>
  );
}

export default App;