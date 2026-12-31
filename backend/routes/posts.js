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
  createComment,
} from "../controllers/postsController.js";
import { validateComment } from "../middleware/validateComment.js";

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

router.post(
  "/:id/comments",
  authenticateToken,
  validateComment,
  validatePostId,
  createComment,
);

export default router;
