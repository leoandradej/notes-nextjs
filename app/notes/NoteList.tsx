"use client";

import Link from "next/link";
import { useState } from "react";

type Note = {
  id: number;
  content: string;
  important: boolean;
};

const NoteList = ({ notes }: { notes: Note[] }) => {
  const [showImportant, setShowImportant] = useState(false);

  const notesToShow = showImportant
    ? notes.filter((note) => note.important)
    : notes;

  return (
    <div>
      <button onClick={() => setShowImportant(!showImportant)}>
        {showImportant ? "Show all" : "Show important"}
      </button>
      <ul>
        {notesToShow.map(({ id, content, important }) => (
          <li key={id}>
            <Link href={`/notes/${id}`}>{content}</Link>
            {important && <strong>(important)</strong>}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NoteList;
