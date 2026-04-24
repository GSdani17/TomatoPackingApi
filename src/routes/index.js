
const dashboardRoutes = require('./dashboardRoutes');
const loginRoutes = require('./loginRoutes')

module.exports = (app) => {
    app.use("/api/dashboard",dashboardRoutes)
   app.use("/api/login", loginRoutes)

};
