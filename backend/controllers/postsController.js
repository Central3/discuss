import { matchedData } from "express-validator";

import { prisma } from "../lib/prisma.js";

export async function getAllPosts(req, res) {
  const posts = await prisma.post.findMany({
    select: {
      id: true,
      title: true,
      content: true,
      createdAt: true,
      author: {
        select: {
          username: true,
        },
      },
    },
  });

  res.json({ posts });
}

export async function createPost(req, res) {
  const { title, content } = matchedData(req);
  const post = await prisma.post.create({
    data: {
      title,
      content,
      authorId: req.user.sub,
    },
  });

  res.json({ post });
}

export async function getPostById(req, res) {
  const post = await prisma.post.findUnique({
    where: { id: req.postId },
    select: {
      id: true,
      title: true,
      content: true,
      createdAt: true,
      updatedAt: true,
      comments: {
        select: {
          content: true,
          user: {
            select: {
              username: true,
            },
          },
        },
      },
    },
  });

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.json({ post });
}

export async function deletePost(req, res) {
  const deletedPost = await prisma.post.delete({
    where: {
      id: req.postId,
    },
  });

  res.json({ deletedPost });
}

export async function updatePost(req, res) {
  const { title, content } = matchedData(req);
  const updatedPost = await prisma.post.update({
    where: { id: req.postId },
    data: {
      title,
      content,
    },
  });

  res.json({ updatedPost });
}

export async function createComment(req, res) {
  const post = await prisma.post.findUnique({
    where: {
      id: req.postId,
    },
  });

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  const { content } = matchedData(req);

  const comment = await prisma.comment.create({
    data: {
      content,
      postId: req.postId,
      userId: req.user.sub,
    },
  });

  res.json({ message: "Comment created" });
}
