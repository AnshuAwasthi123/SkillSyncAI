const companies = require("../data/companies");


// Get all companies
const getCompanies = (req, res) => {
  try {
    res.status(200).json({
      success: true,
      count: companies.length,
      companies: companies
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch companies",
      error: error.message
    });
  }
};


// Get company by id
const getCompanyById = (req, res) => {
  try {
    const id = Number(req.params.id);

    const company = companies.find(
      item => item.id === id
    );

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company not found"
      });
    }

    res.status(200).json({
      success: true,
      company: company
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching company",
      error: error.message
    });
  }
};


module.exports = {
  getCompanies,
  getCompanyById
};