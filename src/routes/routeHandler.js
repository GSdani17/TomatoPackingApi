module.exports = async ({ req, res, action, errorLabel = "Hubo un error" }) => {
  try {
    // Ejecutamos el controller
    const result = await action(req, res);

    // Si el controller ya respondió, no hacemos nada
    if (res.headersSent) return;

    // Si el controller devolvió algo, lo respondemos
    return res.json(result);

  } catch (error) {
    console.error("routeHandler error:", error);

    if (!res.headersSent) {
      return res.status(500).json({
        isValid: false,
        message: typeof errorLabel === "string" ? errorLabel : errorLabel.es,
        error: error.message,
      });
    }
  }
};