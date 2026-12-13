// ===============================================
// SkillSyncAI - Advanced Skill Matching Engine
// ===============================================

const skills = require("./skills");

/**
 * Normalize text for better matching
 */
const normalizeText = (text = "") => {
  return text
    .toLowerCase()
    .replace(/\r/g, " ")
    .replace(/\n/g, " ")
    .replace(/\t/g, " ")
    .replace(/[.,/#!$%^&*;:{}=\-_`~()"'?<>[\]\\|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
};

/**
 * Escape regex characters
 */
const escapeRegex = (string) => {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

/**
 * Skill aliases
 */
const aliases = {
  "reactjs": "react",
  "react.js": "react",
  "node": "node js",
  "nodejs": "node js",
  "node.js": "node js",
  "expressjs": "express",
  "express.js": "express",
  "mongodb atlas": "mongodb",
  "mongo db": "mongodb",
  "mysql server": "mysql",
  "js": "javascript",
  "ts": "typescript",
  "py": "python",
  "gcp": "google cloud",
  "aws cloud": "aws",
  "ml": "machine learning",
  "ai": "artificial intelligence",
  "dl": "deep learning",
  "nlp": "nlp",
  "cv": "computer vision",
  "restful api": "rest api",
  "restful apis": "rest api",
  "github actions": "github actions",
  "tailwind": "tailwind css",
  "bootstrap 5": "bootstrap",
  "bootstrap4": "bootstrap",
  "powerbi": "power bi",
  "vs code": "visual studio code",
  "vscode": "visual studio code"
};

/**
 * Match skills from resume text
 */
const matchSkills = (resumeText = "") => {

  const text = normalizeText(resumeText);

  const foundSkills = new Set();

  // Match master skills
  skills.forEach((skill) => {

    const normalizedSkill = normalizeText(skill);

    const regex = new RegExp(
      `\\b${escapeRegex(normalizedSkill)}\\b`,
      "i"
    );

    if (regex.test(text)) {
      foundSkills.add(skill);
    }

  });

  // Match aliases
  Object.keys(aliases).forEach((alias) => {

    const regex = new RegExp(
      `\\b${escapeRegex(normalizeText(alias))}\\b`,
      "i"
    );

    if (regex.test(text)) {
      foundSkills.add(aliases[alias]);
    }

  });

  return Array.from(foundSkills).sort();

};

module.exports = matchSkills;