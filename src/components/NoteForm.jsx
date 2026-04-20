"use client"
import {useState} from "react"

export default function NoteForm({onNoteCreated}) {
    const [title,setTitle] = useState("")
    const [description,setDescription] = useState("")
    const [loading,setLoading] = useState(false)
    
    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!title.trim() || !description.trim()) return
        setLoading(true)
        try {
            const res = await fetch("/api/notes", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({title,description})
            })
            const newNote = await res.json()
            onNoteCreated(newNote)
            setTitle("")
            setDescription("")
        } catch (error) {
            console.error("Failed to crate the note",error)
        } finally{
            setLoading(false)
        }
    }


    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 bg-white p-6 rounded-xl shadow-md">
            <h2 className='text-lg font-semibold text-gray-800'>New Note</h2>
            <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} className="border border-gray-300 text-black rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"/>
            <input type="text" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} className="border text-black border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"/>
            <button type="submit" disabled={loading} className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 rounded-lg disabled:opactiy-50 transition">{loading ? "Saving..." : "Add Note"}</button>
        </form>
    )
}