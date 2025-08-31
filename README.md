# PDF Generation Service

This service generates a PDF document from an HTML string. It is designed to be deployed as an AWS Lambda function.

## How to Use

The service is invoked by sending a POST request to the Lambda function's endpoint. The request body must be a JSON object containing an `html` property.

### Input

The service expects a JSON object with the following structure:

```json
{
  "html": "<h1>Your HTML content here</h1>"
}
```

The `html` property must be a string containing the HTML content to be rendered as a PDF.

### Output

The service returns a JSON object with the following structure:

```json
{
  "statusCode": 200,
  "headers": {
    "Content-Type": "application/pdf",
    "Content-Disposition": "inline; filename=document.pdf"
  },
  "body": {
    "pdfBase64": "<base64-encoded-pdf>"
  }
}
```

The `pdfBase64` property contains the base64-encoded PDF content.

## PDF Generation Details

The PDF generation is performed using `puppeteer-core` and `@sparticuz/chromium`. The following options are used for the PDF generation:

*   **Format**: A4
*   **Landscape**: true
*   **Margin**: 10mm on all sides
*   **Print Background**: true
