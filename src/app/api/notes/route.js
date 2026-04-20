import {NextResponse} from 'next/server'
import connectDB from '@/lib/db.js'
import Note from '@/models/Note.js'

// GET /api/notes - Fetch all the notes
export async function GET(){
    try{
        await connectDB()
        const notes = await Note.find().sort({createdAt: -1})
        return NextResponse.json(notes, {status: 200})
    } catch(error){
        return NextResponse.json({error: "Failed to fetch notes"}, {status: 500})
    }
}

// POST /api/notes - Create the note
export async function POST(req) {
    try {
        await connectDB()
        const body = await req.json()
        console.log("data: ",body)
        const note = await Note.create(body)
        return NextResponse.json(note, {status: 201})
    } catch (error) {
        console.log("error: ",error.message)
        return NextResponse.json({"error": error.message},{status: 500})
    }
}