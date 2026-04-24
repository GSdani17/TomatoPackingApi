
require('dotenv').config(); 
const express = require('express');
const bodyParser = require('body-parser');
const { getConnection }  = require('./src/database/connection');
const init = require('./init');

const app = express();

const port = process.env.PORT || 3004;
const cookieParser = require("cookie-parser");
app.use(cookieParser());
//  Middlewares deben estar antes de montar rutas
app.use(bodyParser.json({ limit: '15mb', extended: true }));
app.use(bodyParser.urlencoded({ extended: true }));
//  CORS
app.use((req, res, next) => {
res.header(
  "Access-Control-Allow-Origin",
  process.env.FRONTEND_URL
);
  res.header("Access-Control-Allow-Credentials", "true");

  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization, Cookie"
  );

  res.header(
    "Access-Control-Expose-Headers",
    "Set-Cookie, Authorization"
  );

  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");

  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }

  next();
});

//  Inicializar rutas DESPUÉS de middlewares
init(app);

//  Luego iniciar servidor
app.listen(port, async () => {
  console.log('server running on port', port);

  const pool = await getConnection();
  if (pool) {
    console.log('DB connection stablished');
  } else {
    console.error('Fallo en la conexion');
  }
});