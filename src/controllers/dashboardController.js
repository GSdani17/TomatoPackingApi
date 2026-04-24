const { getConnection } = require("../database/connection");
const sql = require("mssql");
module.exports = {
  //////////////////////////////////////////////////////////////////////////
  async getRemissionsHeavyDischarged(req, res) {
    try {
      const { fecha, page = 1, pageSize = 15, estado = null } = req.query;
      const pool = await getConnection();
      const response = await pool.request()
        .input("fecha", sql.Date, fecha)
        .input("page", sql.Int, page)
        .input("pageSize", sql.Int, pageSize)
        .input("estado", sql.VarChar(20), estado)
        .execute("SPC05_GetRemissionsHeavyDischarged");
      res.send({
        isValid: true,
        data: response.recordsets[0],      // tabla paginada
        total: response.recordsets[1][0].TotalRows,
        summary: response.recordsets[2][0],
        chartData: response.recordsets[3], // 
        cultivoPesoNeto: response.recordsets[4]
      });
    } catch (error) {
      res.status(500).send({ isValid: false, error: error.message });
    }
  }
  ,
  async getBinsBatchProcessing(req, res) {
    try {
      const { fecha } = req.query;
      const pool = await getConnection();
      const response = await pool.request()
        .input("fecha", sql.Date, fecha)
        .execute("SPC05_GetBinsBatchProcessing")
      res.send({
        isValid: true,
        data: response.recordsets[0],
        summary: response.recordsets[1][0],
        cultivoSummary: response.recordsets[2]
      });
    } catch (error) {
      console.log(error);
      res.status(500);
      res.send({ isValid: false, error: error.message })
    }
  }
  ,
  async getkilogramsReceivedProcessedByCrop(req, res) {
    try {
      const { fecha } = req.query;
      const pool = await getConnection();

      const response = await pool.request()
        .input("fecha", sql.Date, fecha)
        .execute("SPC05_GetkilogramsReceivedProcessedByCrop");
      res.send({
        isValid: true,
        data: response.recordsets[0],        // detalle lote
        summary: response.recordsets[1][0],  // global
        cultivoSummary: response.recordsets[2] // por cultivo
      });

    } catch (error) {
      res.status(500).send({ isValid: false, error: error.message });
    }
  }
  ,
  async getProductionByPackedBundle(req, res) {
    try {
      const { fecha } = req.query;

      const pool = await getConnection();
      const response = await pool.request()
        .input("dfecha", sql.Date, fecha) // 
        .execute("SPC05_GetProductionByPackedBundle");

      res.send({
        isValid: true,
        data: response.recordsets[0],
        cultivoSummary: response.recordsets[1],
        summary: response.recordsets[2][0]
      });

    } catch (error) {
      console.log(error);
      res.status(500).send({
        isValid: false,
        error: error.message
      });
    }
  }
  ,
 async getLineasPorCutivo(req, res) {
  try {
    const { fecha } = req.query;

    const pool = await getConnection();

    const response = await pool.request()
      .input("dfecha", sql.Date, fecha)
      .execute("SPC05_LineasPorCultivoPRO");

    res.send({
      isValid: true,
      data: response.recordsets[0],
      cultivoSummary: response.recordsets[1],
      summary: response.recordsets[2][0] || {
        TOTAL_GENERAL_BINS_PROCESADOS: 0
      }
    });

  } catch (error) {
    console.log(error);
    res.status(500).send({
      isValid: false,
      error: error.message
    });
  }
}
};