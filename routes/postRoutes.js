const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createPost,
    getPosts
} = require("../controllers/postController");

router.post("/create", protect, createPost);
router.get("/all", getPosts);

module.exports = router;
