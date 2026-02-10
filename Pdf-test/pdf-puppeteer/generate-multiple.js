const fs = require("fs");
const path = require("path");
const puppeteer = require("puppeteer");
const Handlebars = require("handlebars");
const xlsx = require("xlsx");

class BulkCertificateGenerator {
  constructor() {
    this.templatePath = path.join(__dirname, "templates", "certificate.html");
    this.outputDir = path.join(__dirname, "output");
    this.excelPath = path.join(__dirname, "students.xlsx");

    // Ensure output folder exists
    if (!fs.existsSync(this.outputDir)) {
      fs.mkdirSync(this.outputDir);
    }
  }

  /**
   * Compile HTML template with dynamic data
   */
  compileTemplate(data) {
    const html = fs.readFileSync(this.templatePath, "utf8");
    const template = Handlebars.compile(html);
    return template(data);
  }

  /**
   * Read Excel → JSON array
   */
  readExcel() {
    const workbook = xlsx.readFile(this.excelPath);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];

    return xlsx.utils.sheet_to_json(sheet);
  }

  /**
   * Generate single PDF
   */
  async generatePdf(page, student) {
    const finalHtml = this.compileTemplate({
      name: student.Name,
      startDate: student.StartDate,
      endDate: student.EndDate,
      achievement: student.Achievement,
    });

    // 🔥 FIXED timeout issue here
    await page.setContent(finalHtml, {
      waitUntil: "domcontentloaded",
      timeout: 0,
    });

    const fileName = `${student.Name.replace(/\s+/g, "_")}.pdf`;
    const outputPath = path.join(this.outputDir, fileName);

    await page.pdf({
      path: outputPath,
      format: "A4",
      printBackground: true,
    });

    console.log("✅ Generated:", fileName);
  }

  /**
   * MAIN bulk generator
   */
  async generateAllCertificates() {
    try {
      const students = this.readExcel();

      // 🔥 Stable puppeteer launch
      const browser = await puppeteer.launch({
        headless: "new",
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
      });

      const page = await browser.newPage();

      for (const student of students) {
        await this.generatePdf(page, student);
      }

      await browser.close();

      console.log("🎉 All certificates generated successfully");
    } catch (error) {
      console.error("❌ Bulk generation error:", error.message);
    }
  }
}

/* ========= RUN SCRIPT ========= */

const generator = new BulkCertificateGenerator();
generator.generateAllCertificates();
