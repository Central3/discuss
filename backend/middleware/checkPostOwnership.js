import { prisma } from "../lib/prisma.js";

export async function checkPostOwnership(req, res, next) {
  const postId = parseInt(req.params.id);
  const post = await prisma.post.findUnique({
    where: {
      id: postId,
    },
  });

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  if (post.authorId !== req.user.sub) {
    return res.status(403).json({ message: "You do not own this post" });
  }
  next();
}
