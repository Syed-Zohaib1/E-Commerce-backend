import { get_Kpi_Summary } from "../services/saleAnalytics.service.js";
export const get_Kpi_SummaryController = async (req, res) => {
  try {
    const result = get_Kpi_Summary();
    return res.json({ message: "All Kpi summary!", result });
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};
