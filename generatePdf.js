// const puppeteer = require("puppeteer");
const chromium = require("@sparticuz/chromium");
const puppeteer = require("puppeteer-core");

exports.getPdfBuffer = async (html) => {
  let browser;
  try {
    const executablePath = process.env.AWS_EXECUTION_ENV
      ? await chromium.executablePath() // Path for Lambda
      : "/usr/bin/google-chrome-stable";

    browser = await puppeteer.launch({
      args: [
        ...chromium.args,
        "--disable-software-rasterizer",
        "--disable-dev-shm-usage",
      ],
      executablePath: executablePath,
      headless: chromium.headless,
    });

    const page = await browser.newPage();
    await page.setContent(html, {
      waitUntil: "networkidle0",
    });

    const pdfOptions = {
      format: "A4",
      landscape: true,
      margin: {
        top: "10mm",
        bottom: "10mm",
        left: "10mm",
        right: "10mm",
      },
      printBackground: true,
    };

    const pdfBuffer = await page.pdf(pdfOptions);
    console.log("PDF generated successfully", pdfBuffer);
    return pdfBuffer;
  } catch (err) {
    console.error("PDF generation failed:", err);
    return null;
  } finally {
    if (browser) {
      await browser.close();
    }
  }
};
