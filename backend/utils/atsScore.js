// =========================================
// SkillSyncAI - Professional ATS Score Engine
// =========================================

const matchSkills = require("./matchSkills");

const calculateATS = (resumeText = "") => {

    const text = resumeText.toLowerCase();

    const foundSkills = matchSkills(resumeText);

    let score = 0;

    const analysis = {};

    // -----------------------
    // Contact Information
    // -----------------------

    const hasEmail =
        /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(text);

    const hasPhone =
        /(\+91[- ]?)?[6-9]\d{9}/.test(text);

    const hasLinkedIn =
        text.includes("linkedin");

    const hasGitHub =
        text.includes("github");

    let contactScore = 0;

    if (hasEmail) contactScore += 3;
    if (hasPhone) contactScore += 3;
    if (hasLinkedIn) contactScore += 2;
    if (hasGitHub) contactScore += 2;

    score += contactScore;

    analysis.contact = {
        email: hasEmail,
        phone: hasPhone,
        linkedin: hasLinkedIn,
        github: hasGitHub,
        score: contactScore
    };

    // -----------------------
    // Skills
    // -----------------------

    const skillScore = Math.min(foundSkills.length, 25);

    score += skillScore;

    analysis.skills = {
        total: foundSkills.length,
        score: skillScore
    };

    // -----------------------
    // Education
    // -----------------------

    const educationKeywords = [
        "b.tech",
        "btech",
        "m.tech",
        "mtech",
        "b.e",
        "be",
        "mca",
        "bca",
        "b.sc",
        "bsc",
        "msc",
        "phd",
        "college",
        "university"
    ];

    let educationScore = 0;

    educationKeywords.forEach(keyword => {

        if (text.includes(keyword)) {

            educationScore = 10;

        }

    });

    score += educationScore;

    analysis.education = educationScore;

    // -----------------------
    // Projects
    // -----------------------

    const projectKeywords = [
        "project",
        "projects",
        "developed",
        "built",
        "implemented",
        "application",
        "website"
    ];

    let projectScore = 0;

    projectKeywords.forEach(keyword => {

        if (text.includes(keyword)) {

            projectScore = 15;

        }

    });

    score += projectScore;

    analysis.projects = projectScore;

    // -----------------------
    // Experience
    // -----------------------

    const experienceKeywords = [
        "experience",
        "internship",
        "intern",
        "worked",
        "software engineer",
        "developer"
    ];

    let experienceScore = 0;

    experienceKeywords.forEach(keyword => {

        if (text.includes(keyword)) {

            experienceScore = 15;

        }

    });

    score += experienceScore;

    analysis.experience = experienceScore;

    // -----------------------
    // Certifications
    // -----------------------

    const certificationKeywords = [
        "certificate",
        "certification",
        "certified",
        "nptel",
        "coursera",
        "udemy",
        "aws",
        "google"
    ];

    let certificationScore = 0;

    certificationKeywords.forEach(keyword => {

        if (text.includes(keyword)) {

            certificationScore = 10;

        }

    });

    score += certificationScore;

    analysis.certifications = certificationScore;

    // -----------------------
    // Resume Sections
    // -----------------------

    const sections = [
        "summary",
        "objective",
        "education",
        "skills",
        "projects",
        "experience",
        "certification",
        "achievements"
    ];

    let sectionCount = 0;

    sections.forEach(section => {

        if (text.includes(section)) {

            sectionCount++;

        }

    });

    const sectionScore = Math.min(sectionCount, 5);

    score += sectionScore;

    analysis.sections = sectionCount;

    // -----------------------
    // Resume Length
    // -----------------------

    const words = text.split(/\s+/).length;

    let lengthScore = 0;

    if (words >= 300) {

        lengthScore = 10;

    }
    else if (words >= 200) {

        lengthScore = 8;

    }
    else if (words >= 150) {

        lengthScore = 6;

    }
    else {

        lengthScore = 2;

    }

    score += lengthScore;

    analysis.words = words;

    // -----------------------
    // Final Score
    // -----------------------

    if (score > 100) {

        score = 100;

    }

    return {

        atsScore: score,

        analysis,

        foundSkills

    };

};

module.exports = calculateATS;