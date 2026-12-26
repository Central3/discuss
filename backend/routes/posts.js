import express from "express";
import { prisma } from "../lib/prisma.js";
import { authenticateToken } from "../middleware/authenticateToken.js";
import { authorOnly } from "../middleware/authorOnly.js";
import { checkPostOwnership } from "../middleware/checkPostOwnership.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const posts = await prisma.post.findMany();
  res.json({ posts });
});

router.post("/", authenticateToken, authorOnly, async (req, res) => {
  const post = await prisma.post.create({
    data: {
      title: req.body.title,
      content: req.body.content,
      authorId: req.user.sub,
    },
  });

  res.json({ post });
});

router.get("/:id", async (req, res) => {
  const post = await prisma.post.findUnique({
    where: { id: parseInt(req.params.id) },
  });

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.json(post);
});

router.delete(
  "/:id",
  authenticateToken,
  authorOnly,
  checkPostOwnership,
  async (req, res) => {
    const postId = parseInt(req.params.id);

    const deletePost = await prisma.post.delete({
      where: {
        id: postId,
      },
    });

    res.json(deletePost);
  },
);

router.put(
  "/:id",
  authenticateToken,
  authorOnly,
  checkPostOwnership,
  async (req, res) => {
    const postId = parseInt(req.params.id);

    const updatePost = await prisma.post.update({
      where: { id: postId },
      data: {
        title: req.body.title,
        content: req.body.content,
      },
    });

    res.json(updatePost);
  },
);

export default router;
