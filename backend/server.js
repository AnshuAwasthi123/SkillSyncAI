const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();


// =====================
// Middlewares
// =====================

app.use(cors());

app.use(express.json());


// =====================
// Data Imports
// =====================

const companies = require("./data/companies");
const governmentJobs = require("./data/governmentjobs");
const exams = require("./data/exams");
const courses = require("./data/courses");
const scholarships = require("./data/scholarships");


// =====================
// Routes Imports
// =====================

const authRoutes = require("./routes/authRoutes");
const companyRoutes = require("./routes/companyRoutes");
const careerRoutes = require("./routes/careerRoutes");
const uploadRoutes = require("./routes/uploadRoutes");


// =====================
// API Routes
// =====================

app.use("/api/auth", authRoutes);

app.use("/api/companies", companyRoutes);

app.use("/api/career", careerRoutes);

app.use("/api/upload", uploadRoutes);


// =====================
// Test Route
// =====================

app.get("/", (req, res) => {

  res.json({

    success: true,

    message: "SkillSyncAI Backend Running 🚀"

  });

});


// =====================
// Data Test Route
// =====================

app.get("/api/data", (req, res) => {

  res.json({

    companies,

    governmentJobs,

    exams,

    courses,

    scholarships

  });

});


// =====================
// Server Start
// =====================

const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {

  console.log(
    `SkillSyncAI Server running on port ${PORT}`
  );

});