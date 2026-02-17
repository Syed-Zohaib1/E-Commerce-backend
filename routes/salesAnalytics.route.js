import express from "express";
import { get_Kpi_SummaryController } from "../controllers/saleAnalytics.Controller.js";
const router = express.Router();
router.get("/get_Kpi_Summary", get_Kpi_SummaryController);

export default router;
