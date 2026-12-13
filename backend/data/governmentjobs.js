const governmentJobs = [
  {
    id: 1,
    name: "UPSC Civil Services",
    department: "Central Government",
    education: ["graduation"],
    departments: ["all"],
    posts: ["IAS", "IPS", "IFS", "IRS"],
    exam: "UPSC CSE",
    website: "https://upsc.gov.in"
  },

  {
    id: 2,
    name: "SSC CGL",
    department: "SSC",
    education: ["graduation"],
    departments: ["all"],
    posts: [
      "Income Tax Inspector",
      "CBIC Inspector",
      "Assistant Section Officer",
      "Auditor"
    ],
    exam: "SSC CGL",
    website: "https://ssc.gov.in"
  },

  {
    id: 3,
    name: "SSC CHSL",
    department: "SSC",
    education: ["12th"],
    departments: ["all"],
    posts: [
      "LDC",
      "DEO",
      "Postal Assistant"
    ],
    exam: "SSC CHSL",
    website: "https://ssc.gov.in"
  },

  {
    id: 4,
    name: "SSC JE",
    department: "SSC",
    education: ["btech", "diploma"],
    departments: [
      "civil",
      "mechanical",
      "electrical"
    ],
    posts: ["Junior Engineer"],
    exam: "SSC JE",
    website: "https://ssc.gov.in"
  },

  {
    id: 5,
    name: "IBPS PO",
    department: "Banking",
    education: ["graduation"],
    departments: ["all"],
    posts: ["Probationary Officer"],
    exam: "IBPS PO",
    website: "https://ibps.in"
  },

  {
    id: 6,
    name: "SBI PO",
    department: "Banking",
    education: ["graduation"],
    departments: ["all"],
    posts: ["Probationary Officer"],
    exam: "SBI PO",
    website: "https://sbi.co.in"
  },

  {
    id: 7,
    name: "RRB NTPC",
    department: "Railway",
    education: ["12th", "graduation"],
    departments: ["all"],
    posts: [
      "Station Master",
      "Goods Guard",
      "Clerk"
    ],
    exam: "RRB NTPC",
    website: "https://indianrailways.gov.in"
  },

  {
    id: 8,
    name: "ISRO Scientist",
    department: "ISRO",
    education: ["btech", "mtech"],
    departments: [
      "computer science",
      "information technology",
      "electronics",
      "mechanical",
      "electrical"
    ],
    posts: [
      "Scientist SC"
    ],
    exam: "ISRO Recruitment",
    website: "https://www.isro.gov.in"
  },

  {
    id: 9,
    name: "DRDO Scientist",
    department: "DRDO",
    education: ["btech", "mtech"],
    departments: [
      "computer science",
      "information technology",
      "electronics",
      "mechanical"
    ],
    posts: [
      "Scientist B"
    ],
    exam: "DRDO RAC",
    website: "https://rac.gov.in"
  },

  {
    id: 10,
    name: "Indian Army",
    department: "Defence",
    education: ["12th", "graduation", "btech"],
    departments: ["all"],
    posts: [
      "Technical Officer",
      "Lieutenant",
      "Soldier"
    ],
    exam: "TES / CDS / NCC",
    website: "https://joinindianarmy.nic.in"
  }
];

module.exports = governmentJobs;