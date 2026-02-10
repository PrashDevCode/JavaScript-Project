const fs = require("fs");
const path = require("path");
const { PDFDocument, rgb, StandardFonts } = require("pdf-lib");

class CertificateGenerator {
  constructor() {
    // Paths define
    this.templatePath = path.join(__dirname, "templates", "certificate.pdf");
    this.outputDir = path.join(__dirname, "output");

    // Ensure output folder exists
    if (!fs.existsSync(this.outputDir)) {
      fs.mkdirSync(this.outputDir);
    }
  }

  /**
   * Load PDF template
   */
  async loadTemplate() {
    const pdfBytes = fs.readFileSync(this.templatePath);
    return await PDFDocument.load(pdfBytes);
  }

  /**
   * Draw student data on PDF
   */
  async addStudentData(pdfDoc, student) {
    const page = pdfDoc.getPages()[0];
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

    // 🟢 Draw dynamic values
    page.drawText(student.name, {
      x: 200,
      y: 300,
      size: 24,
      font,
      color: rgb(0, 0, 0),
    });

    page.drawText(`Start Date: ${student.startDate}`, {
      x: 200,
      y: 260,
      size: 14,
      font,
    });

    page.drawText(`End Date: ${student.endDate}`, {
      x: 200,
      y: 240,
      size: 14,
      font,
    });

    page.drawText(`Achievement: ${student.achievement}`, {
      x: 200,
      y: 210,
      size: 16,
      font,
    });
  }

  /**
   * Save generated PDF
   */
  async savePdf(pdfDoc, fileName) {
    const pdfBytes = await pdfDoc.save();
    const outputPath = path.join(this.outputDir, fileName);

    fs.writeFileSync(outputPath, pdfBytes);
    return outputPath;
  }

  /**
   * Main function to generate certificate
   */
  async generateCertificate(student) {
    try {
      const pdfDoc = await this.loadTemplate();

      await this.addStudentData(pdfDoc, student);

      const fileName = `${student.name.replace(/\s+/g, "_")}.pdf`;
      const savedPath = await this.savePdf(pdfDoc, fileName);

      console.log(`✅ Certificate generated: ${savedPath}`);
    } catch (error) {
      console.error("❌ Error generating certificate:", error.message);
    }
  }
}

/* ================= TEST RUN ================= */

const generator = new CertificateGenerator();

const sampleStudent = {
  name: "Shubham Singh",
  startDate: "01 Jan 2026",
  endDate: "31 Jan 2026",
  achievement: "Excellent Performance",
};

generator.generateCertificate(sampleStudent);
