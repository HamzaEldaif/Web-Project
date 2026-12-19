// Express 4 does not catch rejected promises, so wrap async handlers.
export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

export function allowedOrigins() {
  return (process.env.CLIENT_URL || "")
    .split(",")
    .map((url) => url.trim().replace(/\/$/, ""))
    .filter(Boolean);
}

// Extra CSRF protection: browsers always send Origin on cross-site writes.
// If it is present and not one of our client URLs, refuse the request.
export function originGuard(req, res, next) {
  const unsafe = ["POST", "PUT", "PATCH", "DELETE"].includes(req.method);
  const origin = req.headers.origin;
  if (unsafe && origin && !allowedOrigins().includes(origin.replace(/\/$/, ""))) {
    return res.status(403).json({ message: "Origin not allowed." });
  }
  next();
}
