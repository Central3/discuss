import express from "express";
import { prisma } from "../lib/prisma.js";
import { authenticateToken } from "../middleware/authenticateToken.js";
import { adminOnly } from "../middleware/adminOnly.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const posts = await prisma.post.findMany();
  res.json({ posts });
});

router.post("/", authenticateToken, adminOnly, async (req, res) => {
  const post = await prisma.post.create({
    data: {
      title: req.body.title,
      content: req.body.content,
      authorId: parseInt(req.body.authorId),
    },
  });

  res.json({ post });
});

router.get("/:id", async (req, res) => {
  const post = await prisma.post.findUnique({
    where: { id: parseInt(req.params.id) },
  });

  if (!post) {
    return res.json({ message: "Post not found" });
  }

  res.json(post);
});

router.delete("/:id", authenticateToken, adminOnly, async (req, res) => {
  const deletePost = await prisma.post.delete({
    where: {
      id: parseInt(req.params.id),
    },
  });

  res.json(deletePost);
});

router.put("/:id", authenticateToken, adminOnly, async (req, res) => {
  const updatePost = await prisma.post.update({
    where: { id: parseInt(req.params.id) },
    data: {
      title: req.body.title,
      content: req.body.content,
    },
  });

  res.json(updatePost);
});

export default router;
