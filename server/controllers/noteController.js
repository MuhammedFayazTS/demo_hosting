const Note = require('../models/Note');

// GET /api/notes
// Returns all notes that belong to the logged-in user
const getNotes = async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/notes
// Body: { title, content }
// Creates a new note for the logged-in user
const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const note = await Note.create({
      title,
      content,
      userId: req.user._id, // attach note to current user
    });

    res.status(201).json(note);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// PUT /api/notes/:id
// Body: { title, content }
// Updates a note — only if it belongs to the logged-in user
const updateNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    const note = await Note.findOne({ _id: req.params.id, userId: req.user._id });

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    note.title = title || note.title;
    note.content = content !== undefined ? content : note.content;
    await note.save();

    res.json(note);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// DELETE /api/notes/:id
// Deletes a note — only if it belongs to the logged-in user
const deleteNote = async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, userId: req.user._id });

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    res.json({ message: 'Note deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getNotes, createNote, updateNote, deleteNote };
