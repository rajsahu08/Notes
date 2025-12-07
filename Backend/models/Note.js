const mongoose = require('mongoose');
const { Schema } = mongoose;

const NoteSchema = new Schema({
    userID: String,
    title: String,
    description: String
});
const Note = mongoose.model('Note', NoteSchema);
module.exports = Note;