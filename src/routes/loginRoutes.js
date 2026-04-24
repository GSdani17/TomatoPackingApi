const express = require("express");
const router = express.Router();
const routeHandler = require("./routeHandler");
const loginController = require("../controllers/loginController");

router.post("/authenticate-user", (req, res) => {
  routeHandler({
    req,
    res,
    action: loginController.authenticateUser,
    errorLabel: "Hubo un error al iniciar sesión",
  });
});

// Refresh token
router.post("/refresh-token", loginController.refreshToken);

//Logout 
router.post("/logout",(req,res) =>{
 res.clearCookie("refreshToken",
   {
    path:"/",
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });

  return res.json({
    isValid: true,
    message: "Sesión cerrada correctamente",
  });
});
  // -----------------------------------------------------------

module.exports = router;