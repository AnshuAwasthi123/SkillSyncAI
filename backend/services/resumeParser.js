const fs = require("fs");
const pdfParse = require("pdf-parse");

async function resumeParser(filePath) {
  try {
    const buffer = fs.readFileSync(filePath);

    const pdf = await pdfParse(buffer);

    return pdf.text;
  } catch (error) {
    throw new Error("Unable to parse resume.");
  }
}

module.exports = resumeParser;