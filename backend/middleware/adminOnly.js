export function adminOnly(req, res, next) {
  if (!req.user || req.user.role !== "AUTHOR") {
    return res.status(403).json({ message: "Access denied" });
  }
  next();
}
