// Import required packages
const express = require("express");
const fs = require("fs/promises");
const path = require("path");

// Create Express application
const app = express();
const PORT = 3000;

// Middleware to read JSON request data
app.use(express.json());

// JSON file location
const DATA_FILE = path.join(__dirname, "data", "notes.json");

// Read all notes from JSON file
async function readNotes() {
    const data = await fs.readFile(DATA_FILE, "utf8");
    return JSON.parse(data);
}

// Save notes into JSON file
async function saveNotes(notes) {
    await fs.writeFile(
        DATA_FILE,
        JSON.stringify(notes, null, 4),
        "utf8"
    );
}

// Basic API information
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Notes REST API",
        status: "Server is running"
    });
});


// 1. GET - View all notes
app.get("/api/notes", async (req, res) => {
    const notes = await readNotes();

    res.status(200).json({
        success: true,
        count: notes.length,
        data: notes
    });
});


// 2. GET - View a single note by ID
app.get("/api/notes/:id", async (req, res) => {
    const notes = await readNotes();

    const note = notes.find(
        (item) => item.id === req.params.id
    );

    if (!note) {
        return res.status(404).json({
            success: false,
            message: "Note not found"
        });
    }

    res.status(200).json({
        success: true,
        data: note
    });
});


// 3. POST - Create a new note
app.post("/api/notes", async (req, res) => {
    const { title, content } = req.body;

    // Validate required fields
    if (
        typeof title !== "string" ||
        typeof content !== "string" ||
        !title.trim() ||
        !content.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Please provide a valid title and content"
        });
    }

    const notes = await readNotes();

    const newNote = {
        id: require("crypto").randomUUID(),
        title: title.trim(),
        content: content.trim(),
        createdAt: new Date().toISOString()
    };

    notes.push(newNote);

    await saveNotes(notes);

    res.status(201).json({
        success: true,
        message: "Note created successfully",
        data: newNote
    });
});


// 4. PUT - Update an existing note
app.put("/api/notes/:id", async (req, res) => {
    const { title, content } = req.body;

    // Validate input fields
    if (
        typeof title !== "string" ||
        typeof content !== "string" ||
        !title.trim() ||
        !content.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Please provide a valid title and content"
        });
    }

    const notes = await readNotes();

    const noteIndex = notes.findIndex(
        (item) => item.id === req.params.id
    );

    if (noteIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Note not found"
        });
    }

    notes[noteIndex] = {
        ...notes[noteIndex],
        title: title.trim(),
        content: content.trim(),
        updatedAt: new Date().toISOString()
    };

    await saveNotes(notes);

    res.status(200).json({
        success: true,
        message: "Note updated successfully",
        data: notes[noteIndex]
    });
});


// 5. DELETE - Delete a note
app.delete("/api/notes/:id", async (req, res) => {
    const notes = await readNotes();

    const noteIndex = notes.findIndex(
        (item) => item.id === req.params.id
    );

    if (noteIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Note not found"
        });
    }

    const deletedNote = notes.splice(noteIndex, 1)[0];

    await saveNotes(notes);

    res.status(200).json({
        success: true,
        message: "Note deleted successfully",
        data: deletedNote
    });
});


// Handle invalid API routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API endpoint not found"
    });
});


// Start the server
app.listen(PORT, () => {
    console.log(`Notes REST API running at http://localhost:${PORT}`);
});