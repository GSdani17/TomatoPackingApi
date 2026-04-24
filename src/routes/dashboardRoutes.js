const express = require('express');
const routeHandler = require('./routeHandler');
const dashboardController = require('../controllers/dashboardController');
// const authenticateToken = require('../middlewares/authenticateToken');
const router = express.Router();


///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
router.get('/get-remissions-heavy-discharged',/*authenticateToken,*/ async (req, res) => {
    routeHandler({
        req,
        res,
        action: dashboardController.getRemissionsHeavyDischarged,
    });
});

router.get('/get-bins-batch-processing',/*authenticateToken,*/ async (req, res) => {
    routeHandler({
        req,
        res,
        action: dashboardController.getBinsBatchProcessing,
    });
});

router.get('/get-kilograms-received-processed-by-crop',/*authenticateToken,*/ async (req, res) => {
    routeHandler({
        req,
        res,
        action: dashboardController.getkilogramsReceivedProcessedByCrop,
    });
});

router.get('/get-production-by-packed-bundle',/*authenticateToken,*/ async (req, res) => {
    routeHandler({
        req,
        res,
        action: dashboardController.getProductionByPackedBundle,
    });
});

router.get('/get-linea-por-cultivo',/*authenticateToken,*/ async (req, res) => {
    routeHandler({
        req,
        res,
        action: dashboardController.getLineasPorCutivo,
    });
});
module.exports = router;