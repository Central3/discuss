import express from "express";

import { authenticateToken } from "../middleware/authenticateToken.js";
import { authorOnly } from "../middleware/authorOnly.js";
import { checkPostOwnership } from "../middleware/checkPostOwnership.js";
import {
  validatePostId,
  validatePostBody,
} from "../middleware/validatePost.js";
import {
  createPost,
  deletePost,
  getAllPosts,
  getPostById,
  updatePost,
} from "../controllers/postsController.js";

const router = express.Router();

router.get("/", getAllPosts);
router.post("/", authenticateToken, authorOnly, validatePostBody, createPost);
router.get("/:id", validatePostId, getPostById);
router.delete(
  "/:id",
  authenticateToken,
  authorOnly,
  validatePostId,
  checkPostOwnership,
  deletePost,
);

router.put(
  "/:id",
  authenticateToken,
  authorOnly,
  validatePostId,
  checkPostOwnership,
  validatePostBody,
  updatePost,
);

export default router;
