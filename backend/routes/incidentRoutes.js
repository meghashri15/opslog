const express = require("express");
const {
  createIncident,
  getIncidents,
  getIncidentById,
  updateIncident,
  deleteIncident,
} = require("../controllers/incidentController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect); // every incident route requires login

router.route("/").post(createIncident).get(getIncidents);
router
  .route("/:id")
  .get(getIncidentById)
  .patch(updateIncident)
  .delete(deleteIncident);

module.exports = router;
