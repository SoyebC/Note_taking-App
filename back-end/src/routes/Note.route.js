import {
  CreateNote,
  GetNote,
  UpdateNotes,
  DeleteNotes,
} from "../controller/Note.controller.js";
import { Router } from "express";

const router = Router();

router.route("/create-notes").post(CreateNote);
router.route("/get-notes").get(GetNote);

// ✅ FIXED ROUTES
router.route("/update-notes/:id").put(UpdateNotes);
router.route("/delete-notes/:id").delete(DeleteNotes);

export default router;
