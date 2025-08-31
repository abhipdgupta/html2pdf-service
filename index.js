const { getPdfBuffer } = require("./generatePdf.js");

function bufferToStream(buffer) {
  return Readable.from(buffer);
}
function uint8ToBase64(uint8Array) {
  let binaryString = "";
  for (let i = 0; i < uint8Array.length; i++) {
    binaryString += String.fromCharCode(uint8Array[i]);
  }
  return btoa(binaryString);
}

const handler = async (event) => {
  //if not a http method and method post return 500
  //   if (!event.httpMethod) {
  //     return {
  //       statusCode: 500,
  //       body: JSON.stringify({ message: "Invalid event" }),
  //     };
  //   }
  //   if (event.httpMethod !== "POST") {
  //     return {
  //       statusCode: 405,
  //       body: JSON.stringify({ message: "Method Not Allowed" }),
  //     };
  //   }

  let html = "<h1>Default HTML</h1>";
  console.log("Event received:", typeof event, event);
  const body = event;
  try {
    if (body.html) {
      html = body.html;
    } else {
      throw new Error("Invalid event body");
    }
  } catch (err) {
    console.error("Failed to parse event body:", err);
    // fallback to default HTML
    return {
      statusCode: 400,
      body: JSON.stringify({ message: "Invalid event body" }),
    };
  }

  try {
    const pdfBuffer = await getPdfBuffer(html);

    if (!pdfBuffer) {
      return {
        statusCode: 500,
        body: JSON.stringify({ message: "PDF generation failed" }),
      };
    }
    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "inline; filename=document.pdf",
      },
      body: {
        pdfBase64: uint8ToBase64(pdfBuffer),
      },
    };
  } catch (err) {
    console.error("PDF generation error:", err);

    return {
      statusCode: 500,
      body: JSON.stringify({ message: "PDF generation failed" }),
    };
  }
};

exports.handler = handler;

// const run = async () => {
//   const base64 = fs.readFileSync("test.txt", "utf8");
//   fs.writeFileSync("output.pdf", base64, { encoding: "base64" });
// };

// run();
