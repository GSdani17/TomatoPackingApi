const routesLoader = require('./src/routes');


module.exports = (app) => {
  routesLoader(app);
};
