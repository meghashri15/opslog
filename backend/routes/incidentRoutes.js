const express = require("express");
const {
  createIncident,
  getIncidents,
  getIncidentById,
} = require("../controllers/incidentController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect); // every incident route requires login

router.route("/").post(createIncident).get(getIncidents);
router.get("/:id", getIncidentById);

module.exports = router;
