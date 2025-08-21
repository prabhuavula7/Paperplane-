import Note from "../models/note.js";

export async function getAllnotes (req, res) {
    try {
        const notes = await Note.find().sort({createdAt: -1}); // Fetch all notes sorted by creation date
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({message: "Error fetching notes", error: error.message});
        console.error("Internal error in getAllnotes controller:", error);
    }
}

export async function getNotebyId (req, res) {
    try {
        const note = await Note.findById(req.params.id);
        if (!note) return res.status(404).json({message: "Note not found"});
        res.status(200).json(note);
    } catch (error) {
        console.error("Error fetching note by ID:", error);
        res.status(500).json({message: "Error fetching note", error: error.message});
    }
}

export async function createNote(req, res) {
    try {
        const { title, content } = req.body;
        const note = new Note({ title, content });
        const savedNote = await note.save();
        res.status(201).json(savedNote);
    } catch (error) {
        console.error("Error creating note:", error);
        res.status(500).json({message: "Error creating note", error: error.message});
    };
}

export async function updateNote (req, res){
    try {
        const {title, content} = req.body
        const updatedNode = await Note.findByIdAndUpdate(req.params.id, 
            {title, content}, 
            {new: true}
        );
        if (!updatedNode) return res.status(404).json({message: "Note not found"});
        res.status(200).json(updatedNode);
    } catch (error) {
        console.error("Error updating note:", error);
        res.status(500).json({message: "Error updating note", error: error.message});
    };
}

export async function deleteNote (req, res) {
    try {
        const deletedNode = await Note.findByIdAndDelete(req.params.id);
        if (!deletedNode) return res.status(404).json({message: "Note not found"});
        res.status(200).json({message: "Note deleted successfully"});
    } catch (error) {
        console.error("Error deleting note:", error);
        res.status(500).json({message: "Error deleting note", error: error.message});
    }
}