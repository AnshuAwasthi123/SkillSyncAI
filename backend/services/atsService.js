const matchSkills = require("../utils/matchSkills");
const calculateATS = require("../utils/atsScore");

const atsService = (resumeSkills, requiredSkills) => {
  const match = matchSkills(resumeSkills, requiredSkills);

  const ats = calculateATS(resumeSkills, requiredSkills);

  return {
    atsScore: ats.score,
    matchedSkills: match.matched,
    missingSkills: ats.missingSkills,
    suggestions: ats.suggestions,
    matchPercentage: match.percentage,
  };
};

module.exports = atsService;