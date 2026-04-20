"use client"
import { useState, useEffect } from "react"
import NoteForm from "@/components/NoteForm"
import NoteCard from "@/components/NoteCard"
import SearchBar from "@/components/SearchBar"

export default function Home() {
  const [notes, setNotes] = useState([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(true)

  // Fetch all notes when page loads
  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await fetch("/api/notes")
        const data = await res.json()
        setNotes(data)
      } catch (error) {
        console.error("Failed to fetch notes:", error)
      } finally {
        setLoading(false)
      }
    };

    fetchNotes()
  }, [])

  // Called by NoteForm after a note is created
  const handleNoteCreated = (newNote) => {
    setNotes((prev) => [newNote, ...prev]);
  };

  // Called by NoteCard after a note is deleted
  const handleNoteDeleted = (deletedId) => {
    setNotes((prev) => prev.filter((note) => note._id !== deletedId));
  };

  // Called by NoteCard after a note is updated
  const handleNoteUpdated = (updatedNote) => {
    setNotes((prev) =>
      prev.map((note) => (note._id === updatedNote._id ? updatedNote : note))
    );
  };

  // Client-side search filtering
  const filteredNotes = notes.filter((note) =>
    note.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-black py-10 px-4">
      <div className="max-w-2xl mx-auto flex flex-col gap-6">

        <h1 className="text-3xl font-bold text-blue-800 text-center">
          📝 Notes App
        </h1>

        <NoteForm onNoteCreated={handleNoteCreated} />

        <SearchBar value={search} onChange={setSearch} />

        {loading ? (
          <p className="text-center text-gray-500">Loading notes...</p>
        ) : filteredNotes.length === 0 ? (
          <p className="text-center text-gray-400">
            {search ? "No notes match your search." : "No notes yet. Create one!"}
          </p>
        ) : (
          <div className="flex flex-col gap-4">
            {filteredNotes.map((note) => (
              <NoteCard
                key={note._id}
                note={note}
                onDelete={handleNoteDeleted}
                onUpdate={handleNoteUpdated}
              />
            ))}
          </div>
        )}

      </div>
    </main>
  );
}