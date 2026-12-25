import "dotenv/config";
import express from "express";

import authRouter from "./routes/auth.js";
import postsRouter from "./routes/posts.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Root route");
});
app.use("/", authRouter);
app.use("/posts", postsRouter);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
