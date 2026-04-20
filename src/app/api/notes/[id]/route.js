import {NextResponse} from "next/server"
import connectDB from "@/lib/db"
import Note from "@/models/Note"

// PUT /api/notes/:id - update a note
export async function PUT(req, {params}) {
    try {
        await connectDB()
        const {id} = await params
        const body = await req.json()
        const updatedNote = await Note.findByIdAndUpdate(
            id,
            body,
            {new:true}
        )
        if (!updatedNote) {
            return NextResponse.json({error: "Note not found!"},{status: 404})
        }
        return NextResponse.json(updatedNote,{status:200})
    } catch (error) {
        return NextResponse.json({error: "Failed to update the Note"},{status: 500})
    }    
}

// DELETE /api/notes/:id - delete a note
export async function DELETE(req,{params}) {
    try{
        await connectDB()
        const {id} = await params
        const deletedNote = await Note.findByIdAndDelete(id)
        if (!deletedNote) {
            return NextResponse.json({error: "Note not found!"},{status: 404})
        }
        return NextResponse.json({msg: "Note Deleted"}, {status: 200})
    }catch(error){
        return NextResponse.json({error: "Failed to delete the note"},{status: 500})
    }
}