const { getConnection } = require("../database/connection");
const sql = require("mssql");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const bcrypt = require("bcrypt");
const JWT_SECRET = process.env.JWT_SECRET;
const REFRESH_SECRET = process.env.REFRESH_SECRET;

const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "5m";
const REFRESH_EXPIRES_IN = process.env.REFRESH_EXPIRES_IN || "7d";

module.exports = {

  // -----------------------------------------------------------
  // LOGIN
  // -----------------------------------------------------------
  async authenticateUser(req, res) {
    try {
      const { sNomUser, sPasswordUser } = req.body;

      const pool = await getConnection();

      const result = await pool
        .request()
        .input("sNomUser", sql.VarChar, sNomUser)
        .execute("SPC10_MostrarUsuarioMantenimientoActividades");

      // Usuario no existe
      if (!result.recordset.length) {
        return res.status(400).json({ isValid: false, message: "Usuario no encontrado" });
      }

      const user = result.recordset[0];

      // Comparar hash
      let isMatch = false;
      try {
     const dbHash = String(user.passwordUser).trim();
     isMatch = await bcrypt.compare(sPasswordUser, dbHash);
      } catch { /* no error */ }
      // fallback si la DB todavía tiene claves sin hash
      if (!isMatch) isMatch = sPasswordUser === user.passwordUser;
      if (!isMatch) {
        return res.status(401).json({ isValid: false, message: "Contraseña incorrecta" });
      }
      // ACCESS TOKEN
      const accessToken = jwt.sign(
        {
          idUser: user.idUser,
          nomUser: user.nomUser,
          nomPerson: user.nomPerson,
          userType: user.userType,
        },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
      );

      // REFRESH TOKEN
      const refreshToken = jwt.sign(
        { idUser: user.idUser },
        REFRESH_SECRET,
        { expiresIn: REFRESH_EXPIRES_IN }
      );

      // Cookie segura
res.cookie("refreshToken", refreshToken, {
  httpOnly: true,
  secure: false,
  sameSite: "lax",
  path: "/",  // <-- este SÍ permite enviarlo a /api/login/*
});

      return res.json({
        isValid: true,
        token: accessToken,
        user: {
          idUser: user.idUser,
          nomPerson: user.nomPerson,
          nomUser: user.nomUser,
          userType: user.userType,
        },
      });

    } catch (error) {
      console.error(" Error en authenticateUser:", error.message);
      res.status(500).json({ isValid: false, message: "Error interno" });
    }
  },

  // -----------------------------------------------------------
  // REFRESH TOKEN
  // -----------------------------------------------------------
  async refreshToken(req, res) {
    const refresh = req.cookies.refreshToken;

    if (!refresh) {
      return res.status(401).json({ message: "No hay refresh token" });
    }

    try {
      // 1. Verificar refresh token
      const decoded = jwt.verify(refresh, REFRESH_SECRET);

      // 2. Buscar usuario por ID
      const pool = await getConnection();
      const result = await pool
        .request()
        .input("idUser", sql.Int, decoded.idUser)
        .execute("SPC10_ObtenerUsuarioPorId");

      if (!result.recordset.length) {
        return res.status(404).json({ message: "Usuario no encontrado" });
      }

      const user = result.recordset[0];

      // 3. Token nuevo
      const newToken = jwt.sign(
        {
          idUser: user.idUser,
          nomUser: user.nomUser,
          nomPerson: user.nomPerson,
          userType: user.userType,
        },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
      );

      return res.json({ token: newToken });

    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      return res.status(403).json({ message: "Refresh token inválido o expirado" });
    }
  },

  // // -----------------------------------------------------------
  // // LOGOUT
  // // -----------------------------------------------------------
  // async logOut(req, res) {
  //   res.clearCookie("refreshToken", { path: "/" });
  //   res.json({ ok: true });
  // }
};