import Note from "../model/Note.model.js";
import AsyncHandler from "../Utils/AsyncHandler.js";
import Api_Response from "../Utils/ApiResponse.js";
import Api_Error from "../Utils/apiError.js";

// create note
const CreateNote = AsyncHandler(async (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    throw new Api_Error(501, "title and content are required");
  }
  const Newnote = await Note.create({
    title,
    content,
  });
  res
    .status(201)
    .json(new Api_Response(201, "note created successfully", Newnote));
});

// GetAllNotes
const GetNote = AsyncHandler(async (req, res) => {
  const createdNote = await Note.find().sort({ createdAt: -1 });
  res.status(200).json({
    success: true,
    data: createdNote, // ✅ MUST be an ARRAY
    message: "notes fetched successfully",
  });
});

// UpdateNotes

const UpdateNotes = AsyncHandler(async (req, res) => {
  const { title, content } = req.body;
  const updatednote = await Note.findByIdAndUpdate(
    req.params.id,
    { title, content },
    { new: true }
  );
  res.status(201).json(201, "note updated successfully", updatednote);
  if (!updatednote) {
    throw new Api_Error(501, "note not found");
  }
});

// delete notes
const DeleteNotes = AsyncHandler(async (req, res) => {
  const deletenote = await Note.findByIdAndDelete(req.params.id);
  if (!deletenote) {
    throw new Api_Error(501, "note does't exist");
  }
  res
    .status(201)
    .json(new Api_Response(201, "note deleted successfully", deletenote));
});

export { CreateNote, GetNote, UpdateNotes, DeleteNotes };
