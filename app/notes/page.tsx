import Link from "next/link";
import { getNotes } from "../services/notes";

const Notes = async ({
  searchParams,
}: {
  searchParams: Promise<{ important?: string }>;
}) => {
  const { important } = await searchParams;
  const showImportant = important === "true";
  const allNotes = getNotes();
  const notes = showImportant
    ? allNotes.filter((note) => note.important)
    : allNotes;

  return (
    <div>
      <h2>Notes</h2>
      <div>
        <Link href={showImportant ? "/notes" : "/notes?important=true"}>
          {showImportant ? "Show all" : "Show important only"}
        </Link>
      </div>
      <ul>
        {notes.map(({ id, content, important }) => (
          <li key={id}>
            <Link href={`/notes/${id}`}>{content}</Link>
            {important && <strong>(important)</strong>}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Notes;
