// create a new note
import Note from "../models/note.model.js";
export const createNote = async (req, res) => {
    try {
        const { title, content, author } = req.body;
        console.log(req.body);
        const note = new Note({ title, content, author });
        if (!title || !content) {
            return res.status(400).json({ message: "Title and content are required" });
        }
        await note.save();
        res.status(201).json({ message: "Note created successfully" , note});
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
}
// get all notes
export const getAllNotes = async (req, res) => {
    try {
        const notes = await Note.find();
        res.status(200).json({notes});
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
}
// get a note by id
export const getNote = async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json({note});
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

// update a note 
export const updateNote = async (req, res) => {
    try {
        const { title, content, author } = req.body;
        
        // Validate required fields
        if (!title || !content) {
            return res.status(400).json({ message: "Title and content are required" });
        }

        const note = await Note.findById(req.params.id);
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }
        
        // Update note fields
        note.title = title;
        note.content = content;
        if (author) {
            note.author = author;
        }
        
        // Save the updated note
        const updatedNote = await note.save();
        res.status(200).json({ 
            message: "Note updated successfully",
            note: updatedNote 
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

// delete a note
export const deleteNote = async (req, res) => {
    try {
        const note = await Note.findByIdAndDelete(req.params.id);
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json({ message: "Note deleted successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
}
// delete all notes
export const deleteAllNotes = async (req, res) => {
    try {
        await Note.deleteMany();
        res.status(200).json({ message: "All notes deleted successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
}