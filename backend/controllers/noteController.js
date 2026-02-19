const Note = require("../models/Note");

exports.createNote = async (req, res) => {
  const note = await Note.create({
    user: req.user,
    ...req.body
  });
  res.json(note);
};

exports.getNotes = async (req, res) => {
  const notes = await Note.find({ user: req.user }).sort({ pinned: -1 });
  res.json(notes);
};

exports.updateNote = async (req, res) => {
  const note = await Note.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(note);
};

exports.deleteNote = async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};