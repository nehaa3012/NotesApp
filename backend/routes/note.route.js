import express from "express";
import { createNote, getAllNotes, getNote, updateNote, deleteNote, deleteAllNotes } from "../controller/note.js";
const router = express.Router();

router.get("/", getAllNotes);
router.post("/", createNote);
router.get("/:id", getNote);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);
router.delete("/", deleteAllNotes);

export default router;