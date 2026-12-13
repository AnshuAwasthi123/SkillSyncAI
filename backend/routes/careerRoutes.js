const express = require("express");

const router = express.Router();

const {
  getCareerRecommendations,
} = require("../controllers/careerController");

router.post(
  "/recommend",
  getCareerRecommendations
);

module.exports = router;