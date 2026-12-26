export function authorOnly(req, res, next) {
  if (!req.user || req.user.role !== "AUTHOR") {
    return res.status(403).json({ message: "Access denied" });
  }
  next();
}
