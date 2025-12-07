const express = require('express');
const app = express();
const mongoose = require('mongoose');
const Note = require("./models/Note.js");
require('dotenv').config();
const cors = require('cors');

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.mongoURL)
    .then(() => console.log('Database Connected'))
    .catch((err) => console.error('MongoDB Connection Error', err));

app.get('/', (req, res) => {
    res.send("I am Root");
})
// GET /getNotes?userID=<id>
app.get('/getNotes', async (req, res) => {
    try {
        const { userID } = req.query;
        if (!userID) return res.status(400).json({ error: 'userID is required' });
        const notes = await Note.find({ userID }).sort({ _id: -1 });
        res.json({ notes });
    } catch (error) {
        console.error('Error fetching notes:', error);
        res.status(500).json({ error: 'Failed to fetch notes' });
    }
});
app.post('/saveNote', async (req, res) => {
    try {
        const { userID, title, description } = req.body;
        const note = new Note({
            userID,
            title: title.trim(),
            description: description || ''
        });
        await note.save();
        res.status(201).json({ message: 'Note saved successfully', note });
    }
    catch (error) {
        console.error('Error saving note:', error);
        res.status(500).json({ error: 'Failed to save note' });
    }

})

app.listen(3000, () => {
    console.log("Server listening at port 3000");
})