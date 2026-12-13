const express = require("express");
const router = express.Router();

const {
  getCompanies,
  getCompanyById
} = require("../controllers/companyController");


// GET all companies
router.get("/", getCompanies);


// GET company by id
router.get("/:id", getCompanyById);


module.exports = router;