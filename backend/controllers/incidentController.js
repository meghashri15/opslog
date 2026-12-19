const Incident = require("../models/Incident");
const { validateCreateIncident } = require("../utils/validators");

// POST /api/incidents
const createIncident = async (req, res) => {
  const errorMessage = validateCreateIncident(req.body);
  if (errorMessage) {
    return res.status(400).json({ success: false, message: errorMessage });
  }

  const { title, description, service, severity } = req.body;

  const incident = await Incident.create({
    title,
    description,
    service,
    severity,
    owner: req.user._id,
    status: "Open",
    statusHistory: [{ status: "Open" }],
  });

  res.status(201).json({ success: true, data: { incident } });
};

// GET /api/incidents  (only the logged-in user's incidents)
const getIncidents = async (req, res) => {
  const incidents = await Incident.find({ owner: req.user._id }).sort({
    createdAt: -1,
  });
  res
    .status(200)
    .json({ success: true, count: incidents.length, data: { incidents } });
};

// GET /api/incidents/:id
const getIncidentById = async (req, res) => {
  const incident = await Incident.findOne({
    _id: req.params.id,
    owner: req.user._id,
  });
  if (!incident) {
    return res
      .status(404)
      .json({ success: false, message: "Incident not found" });
  }
  res.status(200).json({ success: true, data: { incident } });
};

module.exports = { createIncident, getIncidents, getIncidentById };
