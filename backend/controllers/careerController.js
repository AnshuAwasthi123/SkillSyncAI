const careerEngine = require("../services/careerEngine");

const getCareerRecommendations = async (req, res) => {
  try {
    const {
      education,
      department,
      skills = [],
      interests = [],
      cgpa = 0,
      experience = 0,
      atsScore = 0
    } = req.body;

    // Validation
    if (!education || !department) {
      return res.status(400).json({
        success: false,
        message: "Education and Department are required."
      });
    }

    // Remove duplicate skills
    const uniqueSkills = [...new Set(skills.map(skill => skill.toLowerCase().trim()))];

    // Career Engine Result
    const recommendations = careerEngine({
      education,
      department,
      skills: uniqueSkills,
      interests,
      cgpa,
      experience,
      atsScore
    });

    return res.status(200).json({
      success: true,
      message: "Career recommendations generated successfully.",

      studentProfile: {
        education,
        department,
        cgpa,
        experience,
        atsScore,
        totalSkills: uniqueSkills.length
      },

      recommendations
    });

  } catch (error) {

    console.error("Career Controller Error:", error);

    return res.status(500).json({
      success: false,
      message: "Career recommendation failed.",
      error: error.message
    });

  }
};

module.exports = {
  getCareerRecommendations
};