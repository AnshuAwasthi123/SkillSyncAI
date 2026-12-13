const companies = [

  {
    id: 1,
    name: "Google",
    type: "Product Based",
    education: ["btech", "be", "mtech", "mca"],
    departments: [
      "computer science",
      "information technology",
      "electronics"
    ],
    roles: [
      "Software Engineer",
      "Frontend Developer",
      "Backend Developer",
      "Full Stack Developer",
      "AI Engineer"
    ],
    requiredSkills: [
      "java",
      "python",
      "javascript",
      "react",
      "node js",
      "sql",
      "dsa"
    ],
    preferredSkills: [
      "docker",
      "kubernetes",
      "aws",
      "git",
      "github",
      "system design"
    ],
    minCGPA: 7,
    experience: 0,
    package: "18-60 LPA",
    locations: [
      "Bengaluru",
      "Hyderabad",
      "Gurugram"
    ],
    website: "https://careers.google.com"
  },

  {
    id: 2,
    name: "Microsoft",
    type: "Product Based",
    education: ["btech", "be", "mtech", "mca"],
    departments: [
      "computer science",
      "information technology"
    ],
    roles: [
      "Software Engineer",
      "Cloud Engineer",
      "AI Engineer"
    ],
    requiredSkills: [
      "c#",
      "java",
      "python",
      "azure",
      "sql"
    ],
    preferredSkills: [
      "react",
      "node js",
      "docker",
      "git"
    ],
    minCGPA: 7,
    experience: 0,
    package: "16-55 LPA",
    locations: [
      "Noida",
      "Hyderabad",
      "Bengaluru"
    ],
    website: "https://careers.microsoft.com"
  },

  {
    id: 3,
    name: "Amazon",
    type: "Product Based",
    education: ["btech", "be", "mtech", "mca"],
    departments: [
      "computer science",
      "information technology"
    ],
    roles: [
      "SDE",
      "Cloud Engineer",
      "Data Engineer"
    ],
    requiredSkills: [
      "java",
      "python",
      "aws",
      "dsa",
      "sql"
    ],
    preferredSkills: [
      "docker",
      "react",
      "mongodb",
      "git"
    ],
    minCGPA: 7,
    experience: 0,
    package: "15-45 LPA",
    locations: [
      "Hyderabad",
      "Bengaluru",
      "Chennai"
    ],
    website: "https://www.amazon.jobs"
  },

  {
    id: 4,
    name: "Adobe",
    type: "Product Based",
    education: ["btech", "be", "mtech"],
    departments: [
      "computer science",
      "information technology"
    ],
    roles: [
      "Software Engineer",
      "Frontend Developer"
    ],
    requiredSkills: [
      "javascript",
      "react",
      "java",
      "sql"
    ],
    preferredSkills: [
      "node js",
      "docker",
      "git"
    ],
    minCGPA: 7,
    experience: 0,
    package: "18-42 LPA",
    locations: [
      "Noida",
      "Bengaluru"
    ],
    website: "https://careers.adobe.com"
  },

  {
    id: 5,
    name: "Oracle",
    type: "Product Based",
    education: ["btech", "be", "mca"],
    departments: [
      "computer science",
      "information technology"
    ],
    roles: [
      "Software Engineer",
      "Database Engineer"
    ],
    requiredSkills: [
      "java",
      "sql",
      "oracle",
      "python"
    ],
    preferredSkills: [
      "linux",
      "docker",
      "git"
    ],
    minCGPA: 6.5,
    experience: 0,
    package: "10-30 LPA",
    locations: [
      "Bengaluru",
      "Hyderabad"
    ],
    website: "https://careers.oracle.com"
  },

  {
    id: 6,
    name: "IBM",
    type: "Product Based",
    education: ["btech", "be", "mca"],
    departments: [
      "computer science",
      "information technology",
      "electronics"
    ],
    roles: [
      "Software Engineer",
      "Cloud Engineer",
      "AI Engineer"
    ],
    requiredSkills: [
      "java",
      "python",
      "sql",
      "cloud computing"
    ],
    preferredSkills: [
      "aws",
      "docker",
      "git"
    ],
    minCGPA: 6.5,
    experience: 0,
    package: "8-22 LPA",
    locations: [
      "Pune",
      "Bengaluru",
      "Hyderabad"
    ],
    website: "https://www.ibm.com/careers"
  },

  {
    id: 7,
    name: "Intel",
    type: "Product Based",
    education: ["btech", "be", "mtech"],
    departments: [
      "computer science",
      "electronics"
    ],
    roles: [
      "Software Engineer",
      "Embedded Engineer"
    ],
    requiredSkills: [
      "c",
      "c++",
      "python",
      "linux"
    ],
    preferredSkills: [
      "embedded systems",
      "git"
    ],
    minCGPA: 7,
    experience: 0,
    package: "14-32 LPA",
    locations: [
      "Bengaluru"
    ],
    website: "https://jobs.intel.com"
  },

  {
    id: 8,
    name: "NVIDIA",
    type: "Product Based",
    education: ["btech", "be", "mtech"],
    departments: [
      "computer science",
      "electronics"
    ],
    roles: [
      "Software Engineer",
      "AI Engineer"
    ],
    requiredSkills: [
      "python",
      "c++",
      "deep learning",
      "machine learning"
    ],
    preferredSkills: [
      "cuda",
      "pytorch",
      "tensorflow"
    ],
    minCGPA: 7.5,
    experience: 0,
    package: "25-65 LPA",
    locations: [
      "Pune",
      "Bengaluru"
    ],
    website: "https://www.nvidia.com/en-us/about-nvidia/careers/"
  },

  {
    id: 9,
    name: "Qualcomm",
    type: "Product Based",
    education: ["btech", "be", "mtech"],
    departments: [
      "computer science",
      "electronics"
    ],
    roles: [
      "Software Engineer",
      "Embedded Engineer"
    ],
    requiredSkills: [
      "c",
      "c++",
      "python"
    ],
    preferredSkills: [
      "linux",
      "embedded systems"
    ],
    minCGPA: 7,
    experience: 0,
    package: "18-35 LPA",
    locations: [
      "Hyderabad",
      "Bengaluru"
    ],
    website: "https://www.qualcomm.com/company/careers"
  },

  {
    id: 10,
    name: "SAP",
    type: "Product Based",
    education: ["btech", "be", "mca"],
    departments: [
      "computer science",
      "information technology"
    ],
    roles: [
      "Software Engineer",
      "Cloud Developer"
    ],
    requiredSkills: [
      "java",
      "sql",
      "cloud computing"
    ],
    preferredSkills: [
      "spring boot",
      "docker"
    ],
    minCGPA: 6.5,
    experience: 0,
    package: "10-24 LPA",
    locations: [
      "Bengaluru"
    ],
    website: "https://jobs.sap.com"
  },

  {
    id: 11,
    name: "Cisco",
    type: "Product Based",
    education: ["btech", "be"],
    departments: [
      "computer science",
      "information technology",
      "electronics"
    ],
    roles: [
      "Network Engineer",
      "Software Engineer"
    ],
    requiredSkills: [
      "networking",
      "python",
      "linux"
    ],
    preferredSkills: [
      "ccna",
      "aws"
    ],
    minCGPA: 6.5,
    experience: 0,
    package: "10-25 LPA",
    locations: [
      "Bengaluru"
    ],
    website: "https://jobs.cisco.com"
  },

  {
    id: 12,
    name: "Accenture",
    type: "Service Based",
    education: ["btech", "be", "bca", "mca"],
    departments: [
      "computer science",
      "information technology",
      "electronics"
    ],
    roles: [
      "Associate Software Engineer",
      "Data Analyst",
      "Cloud Associate"
    ],
    requiredSkills: [
      "java",
      "python",
      "sql",
      "communication"
    ],
    preferredSkills: [
      "power bi",
      "aws",
      "excel"
    ],
    minCGPA: 6,
    experience: 0,
    package: "4.5-12 LPA",
    locations: [
      "Noida",
      "Pune",
      "Hyderabad",
      "Bengaluru"
    ],
    website: "https://www.accenture.com/in-en/careers"
  },

  {
    id: 13,
    name: "Deloitte",
    type: "Consulting",
    education: ["btech", "be", "bca", "mca", "mba"],
    departments: [
      "computer science",
      "information technology",
      "commerce"
    ],
    roles: [
      "Consultant",
      "Business Analyst",
      "Data Analyst"
    ],
    requiredSkills: [
      "sql",
      "excel",
      "python"
    ],
    preferredSkills: [
      "power bi",
      "tableau"
    ],
    minCGPA: 6.5,
    experience: 0,
    package: "6-18 LPA",
    locations: [
      "Hyderabad",
      "Gurugram",
      "Bengaluru"
    ],
    website: "https://www2.deloitte.com"
  },

  {
    id: 14,
    name: "Capgemini",
    type: "Service Based",
    education: ["btech", "be", "bca", "mca"],
    departments: [
      "computer science",
      "information technology"
    ],
    roles: [
      "Software Engineer",
      "Analyst"
    ],
    requiredSkills: [
      "java",
      "sql",
      "python"
    ],
    preferredSkills: [
      "react",
      "git"
    ],
    minCGPA: 6,
    experience: 0,
    package: "4-10 LPA",
    locations: [
      "Pune",
      "Mumbai",
      "Hyderabad"
    ],
    website: "https://www.capgemini.com/careers"
  },

  {
    id: 15,
    name: "Cognizant",
    type: "Service Based",
    education: ["btech", "be", "bca", "mca"],
    departments: [
      "computer science",
      "information technology"
    ],
    roles: [
      "Programmer Analyst",
      "Software Engineer"
    ],
    requiredSkills: [
      "java",
      "python",
      "sql"
    ],
    preferredSkills: [
      "git",
      "aws"
    ],
    minCGPA: 6,
    experience: 0,
    package: "4-9 LPA",
    locations: [
      "Chennai",
      "Hyderabad",
      "Pune"
    ],
    website: "https://careers.cognizant.com"
  }

];

module.exports = companies;