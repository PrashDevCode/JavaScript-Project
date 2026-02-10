const fs = require("fs");
const path = require("path");
const puppeteer = require("puppeteer");
const Handlebars = require("handlebars");

class HtmlPdfGenerator {
  constructor() {
    this.templatePath = path.join(__dirname, "templates", "certificate.html");
    this.outputDir = path.join(__dirname, "output");

    if (!fs.existsSync(this.outputDir)) {
      fs.mkdirSync(this.outputDir);
    }
  }

  // HTML template load + variables inject
  compileTemplate(data) {
    const html = fs.readFileSync(this.templatePath, "utf8");
    const template = Handlebars.compile(html);
    return template(data);
  }

  // PDF generate
  async generatePdf(data) {
    const finalHtml = this.compileTemplate(data);

    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    await page.setContent(finalHtml, { waitUntil: "networkidle0" });

    const fileName = `${data.name.replace(/\s+/g, "_")}.pdf`;
    const outputPath = path.join(this.outputDir, fileName);

    await page.pdf({
      path: outputPath,
      format: "A4",
      printBackground: true,
    });

    await browser.close();

    console.log("✅ PDF generated:", outputPath);
  }
}

/* ===== TEST RUN ===== */

const generator = new HtmlPdfGenerator();

generator.generatePdf({
  name: "Prashant Singh",
  startDate: "01 Jan 2026",
  endDate: "31 Jan 2026",
  achievement: "Excellent Performance",
});
