"use client";
import { useState } from "react"

export default function NoteCard({ note, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(note.title)
  const [description, setDescription] = useState(note.description)
  const [loading, setLoading] = useState(false)

  const handleDelete = async () => {
    setLoading(true)
    try {
      await fetch(`/api/notes/${note._id}`, { method: "DELETE" })
      onDelete(note._id)
    } catch (error) {
      console.error("Failed to delete:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdate = async () => {
    if (!title.trim() || !description.trim()) return
    setLoading(true)
    try {
      const res = await fetch(`/api/notes/${note._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });
      const updated = await res.json()
      onUpdate(updated)
      setIsEditing(false)
    } catch (error) {
      console.error("Failed to update:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white p-5 rounded-xl shadow-md flex flex-col gap-3">
      {isEditing ? (
        <>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-1 text-black focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="border border-gray-300 rounded-lg px-3 py-1 text-black focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
          />
          <div className="flex gap-2">
            <button
              onClick={handleUpdate}
              disabled={loading}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded-lg disabled:opacity-50 transition"
            >
              {loading ? "Saving..." : "Save"}
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-1 rounded-lg transition"
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <h3 className="text-lg font-semibold text-gray-800">{note.title}</h3>
          <p className="text-gray-600 text-sm">{note.description}</p>
          <p className="text-xs text-gray-400">
            {new Date(note.createdAt).toLocaleDateString("en-IN", {
              day: "numeric", month: "short", year: "numeric"
            })}
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setIsEditing(true)}
              className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-1 rounded-lg transition"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              disabled={loading}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-lg disabled:opacity-50 transition"
            >
              {loading ? "Deleting..." : "Delete"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}