const departments = [
  {
    name: "Computer Science",
    keywords: [
      "computer science",
      "cse",
      "programming",
      "software",
      "developer",
      "java",
      "python",
      "react",
      "node",
      "mongodb"
    ],
    skills: [
      "Java",
      "Python",
      "C++",
      "JavaScript",
      "React",
      "Node.js",
      "SQL",
      "MongoDB",
      "Git",
      "HTML",
      "CSS"
    ]
  },

  {
    name: "Information Technology",
    keywords: [
      "information technology",
      "it",
      "network",
      "database",
      "cloud",
      "cyber security"
    ],
    skills: [
      "Networking",
      "SQL",
      "Linux",
      "AWS",
      "Azure",
      "Python",
      "Java",
      "Git"
    ]
  },

  {
    name: "Electronics",
    keywords: [
      "electronics",
      "ece",
      "embedded",
      "vlsi",
      "arduino",
      "pcb"
    ],
    skills: [
      "Embedded Systems",
      "Arduino",
      "PCB Design",
      "VLSI",
      "C",
      "C++"
    ]
  },

  {
    name: "Electrical",
    keywords: [
      "electrical",
      "eee",
      "power systems",
      "plc",
      "scada"
    ],
    skills: [
      "PLC",
      "SCADA",
      "Power Systems",
      "MATLAB"
    ]
  },

  {
    name: "Mechanical",
    keywords: [
      "mechanical",
      "cad",
      "solidworks",
      "catia",
      "ansys"
    ],
    skills: [
      "SolidWorks",
      "CATIA",
      "ANSYS",
      "AutoCAD"
    ]
  },

  {
    name: "Civil",
    keywords: [
      "civil",
      "construction",
      "surveying",
      "staad"
    ],
    skills: [
      "AutoCAD",
      "STAAD Pro",
      "Surveying"
    ]
  },

  {
    name: "Commerce",
    keywords: [
      "commerce",
      "accounting",
      "finance",
      "gst",
      "tally"
    ],
    skills: [
      "Accounting",
      "GST",
      "Tally",
      "Excel"
    ]
  },

  {
    name: "MBA",
    keywords: [
      "mba",
      "marketing",
      "management",
      "business"
    ],
    skills: [
      "Marketing",
      "Leadership",
      "Project Management",
      "Business Analysis"
    ]
  },

  {
    name: "Medical",
    keywords: [
      "mbbs",
      "doctor",
      "medical",
      "nursing",
      "pharmacy"
    ],
    skills: [
      "Patient Care",
      "Clinical Research",
      "Medical Coding"
    ]
  }
];

function detectDepartment(text) {

  const resume = text.toLowerCase();

  for (const department of departments) {

    for (const keyword of department.keywords) {

      if (resume.includes(keyword.toLowerCase())) {
        return department;
      }

    }

  }

  return {
    name: "General",
    skills: [
      "Communication",
      "Problem Solving",
      "Teamwork"
    ]
  };
}

module.exports = detectDepartment;