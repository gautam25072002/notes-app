import mongoose from 'mongoose'

const NoteSchema = new mongoose.Schema({
    title:{
        type: String,
        required: [true, "Title is required"],
        trim: true,
    },
    description: {
        type: String,
        required: [true, "Description is required"],
        trim: true,
    },
},
    {
        timestamps: true
    }
)

const Note = mongoose.models.Note || mongoose.model("Note", NoteSchema)

export default Note