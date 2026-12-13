const fs = require("fs");
const pdfParse = require("pdf-parse");

const skills = require("../utils/skills");
const detectDepartment = require("../utils/detectDepartment");
const matchSkills = require("../utils/matchSkills");
const calculateATS = require("../utils/atsScore");

const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No Resume Uploaded",
      });
    }

    const buffer = fs.readFileSync(req.file.path);

    const pdf = await pdfParse(buffer);

    const resumeText = pdf.text;

    const detectedSkills = [];

    skills.forEach((skill) => {
      if (resumeText.toLowerCase().includes(skill.toLowerCase())) {
        detectedSkills.push(skill);
      }
    });

    const department = detectDepartment(resumeText);

    const requiredSkills = department.skills;

    const matched = matchSkills(
      detectedSkills,
      requiredSkills
    );

    const ats = calculateATS(
      detectedSkills,
      requiredSkills
    );

    res.json({
      success: true,

      department: department.name,

      atsScore: ats.score,

      matchPercentage: matched.percentage,

      detectedSkills,

      matchedSkills: matched.matched,

      missingSkills: ats.missingSkills,

      suggestions: ats.suggestions,

      resumeText,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Resume Processing Failed",
    });

  }
};

module.exports = {
  uploadResume,
};