import express from "express";
import dotenv from "dotenv";
import connectDB from "./db/note.db.js";
import noteRoute from "./routes/note.route.js"; 
import cors from "cors";
import authRoute from "./routes/auth.route.js";
dotenv.config();
connectDB();
const app = express();

// middlewares
app.use(express.json());
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));


// routes
app.get("/", (req, res) => {
    res.send("Hello World!");
})
app.use("/api/notes", noteRoute);
app.use("/api/auth", authRoute);

// port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));