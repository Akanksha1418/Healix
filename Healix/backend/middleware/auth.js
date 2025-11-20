import jwt from "jsonwebtoken";

export const requireAuth = (req, res, next) => {
  try {
    const h = req.headers.authorization || req.headers.Authorization;
    if (!h || !h.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }
    const token = h.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.id, name: decoded.name, email: decoded.email };
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
