const jwt = require("jsonwebtoken");

module.exports = function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];

  // Debe venir: "Bearer token"
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Token faltante o formato inválido" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Guardamos info del usuario para el siguiente middleware / controlador
    req.user = decoded;

    return next();

  } catch (err) {
    // Token expirado → El frontend pedirá un refresh token
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Token expirado" });
    }

    // Token firmado con clave incorrecta, manipulado, o corrupto
    return res.status(403).json({ message: "Token inválido" });
  }
};