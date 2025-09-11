const express = require("express");
const { body } = require("express-validator");
const postController = require("../controllers/post.controller");
const auth = require("../middleware/auth");

const router = express.Router();

router.use(auth);

router.get("/", postController.list);
router.get("/:id", postController.getById);
router.post(
  "/",
  [ body("title").notEmpty().withMessage("title es requerido") ],
  postController.create
);
router.put(
  "/:id",
  [ body("title").optional().notEmpty().withMessage("title no puede ser vacío") ],
  postController.update
);
router.delete("/:id", postController.remove);

module.exports = router;