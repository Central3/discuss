import express from "express";
import { matchedData } from "express-validator";
import { prisma } from "../lib/prisma.js";
import { authenticateToken } from "../middleware/authenticateToken.js";
import { authorOnly } from "../middleware/authorOnly.js";
import { checkPostOwnership } from "../middleware/checkPostOwnership.js";
import {
  validatePostId,
  validatePostBody,
} from "../middleware/validatePost.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const posts = await prisma.post.findMany();
  res.json({ posts });
});

router.post(
  "/",
  authenticateToken,
  authorOnly,
  validatePostBody,
  async (req, res) => {
    const { title, content } = matchedData(req);
    const post = await prisma.post.create({
      data: {
        title,
        content,
        authorId: req.user.sub,
      },
    });

    res.json({ post });
  },
);

router.get("/:id", validatePostId, async (req, res) => {
  const post = await prisma.post.findUnique({
    where: { id: req.postId },
  });

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.json({ post });
});

router.delete(
  "/:id",
  authenticateToken,
  authorOnly,
  validatePostId,
  checkPostOwnership,
  async (req, res) => {
    const deletePost = await prisma.post.delete({
      where: {
        id: req.postId,
      },
    });

    res.json({ deletePost });
  },
);

router.put(
  "/:id",
  authenticateToken,
  authorOnly,
  validatePostId,
  checkPostOwnership,
  validatePostBody,
  async (req, res) => {
    const { title, content } = matchedData(req);
    const updatePost = await prisma.post.update({
      where: { id: req.postId },
      data: {
        title,
        content,
      },
    });

    res.json({ updatePost });
  },
);

export default router;
