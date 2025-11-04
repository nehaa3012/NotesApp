import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
    title: {type: String, 
        required: true,
        trim: true,
        lowercase: true
    },
    content: {type: String, 
        required: true,
        trim: true,
        lowercase: true
    },
    author: {type: String, 
        trim: true,
        lowercase: true
    }
},
 {
    timestamps: true
});

export default mongoose.model("Note", noteSchema);
