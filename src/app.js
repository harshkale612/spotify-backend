const express = require("express");
const noteModel = require("./models/note.model");
const app = express();

app.use(express.json());

app.post("/notes", async (req, res) => {
  try {
    const data = req.body;
    await noteModel.create({
      title: data.title,
      description: data.description,
    });
    res.status(201).send({
      message: "Note created successfully",
    });
  } catch (error) {
    res.status(500).send({ message: "Failed to create note", error: error.message });
  }
});

app.get("/notes", async (req, res) => {
  try {
    const notes = await noteModel.find();
    res.status(200).send({
      message: "Notes fetched successfully",
      notes: notes,
    });
  } catch (error) {
    res.status(500).send({ message: "Failed to fetch notes", error: error.message });
  }
});

app.patch("/notes/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const description = req.body.description;
    const note = await noteModel.findOneAndUpdate(
      { _id: id },
      { description: description },
      { new: true }
    );
    if (!note) {
      return res.status(404).send({ message: "Note not found" });
    }
    res.status(200).send({
      message: "Description updated successfully",
    });
  } catch (error) {
    res.status(400).send({ message: "Failed to update note", error: error.message });
  }
});

app.delete("/notes/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const note = await noteModel.findOneAndDelete({ _id: id });
    if (!note) {
      return res.status(404).send({ message: "Note not found" });
    }
    res.status(204).send({
      message: "Note deleted successfully",
    });
  } catch (error) {
    res.status(400).send({ message: "Failed to delete note", error: error.message });
  }
});

module.exports = app;
