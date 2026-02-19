const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const {
  createNote,
  getNotes,
  updateNote,
  deleteNote
} = require("../controllers/noteController");

router.use(auth);

router.route("/")
  .get(getNotes)
  .post(createNote);

router.route("/:id")
  .put(updateNote)
  .delete(deleteNote);

module.exports = router;