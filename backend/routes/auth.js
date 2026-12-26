import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { prisma } from "../lib/prisma.js";

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET;

router.post("/sign-up", async (req, res) => {
  const { name, username, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name,
      username,
      password: hashedPassword,
    },
  });

  res.json({ message: "User created" });
});

router.post("/log-in", async (req, res) => {
  const { username, password } = req.body;

  const user = await prisma.user.findUnique({
    where: { username: username },
  });

  if (!user) return res.status(400).json({ message: "User not found" });

  const match = await bcrypt.compare(password, user.password);

  if (!match) return res.status(400).json({ message: "Incorrect password" });

  jwt.sign(
    { sub: user.id, username: user.username, role: user.role },
    JWT_SECRET,
    (err, token) => {
      if (err) {
        return res.sendStatus(500);
      }
      res.json({ token });
    },
  );
});

export default router;
