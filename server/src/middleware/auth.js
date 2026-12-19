// Blocks the request unless a logged-in session exists.
export function requireAuth(req, res, next) {
  if (!req.session || !req.session.userId) {
    return res.status(401).json({ message: "You must be logged in." });
  }
  next();
}
