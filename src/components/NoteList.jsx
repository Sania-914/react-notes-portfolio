import NoteCard from "./NoteCard";

function NoteList({ notes, deleteNote, pinNote, editNote }) {
  return (
    <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          deleteNote={deleteNote}
          pinNote={pinNote}
          editNote={editNote}
        />
      ))}
    </div>
  );
}

export default NoteList;