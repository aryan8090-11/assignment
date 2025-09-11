# Repository Overview

- Name: PDF-Summarizer (Create React App)
- Primary Tech: React 18, react-scripts 5, react-pdf, pdfjs-dist, axios
- Entry Point: src/index.js -> App -> src/pages/PdfSummarizer
- Styling: src/pages/PdfSummarizer.css and src/App.css
- Public HTML: public/index.html

## App Structure
- src/App.js renders <PdfSummarizer/>
- src/pages/PdfSummarizer.js contains the main UI for PDF upload, parsing text using pdfjs, and a simple sentence-based summarizer.
- Footer styles exist in PdfSummarizer.css (.footer, .footer-text), but footer markup may need to be added in PdfSummarizer.js.

## Commands
- Start: npm start
- Build: npm run build
- Test: npm test

## Notes
- pdfjs worker is loaded from CDN: `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`
- No backend in this repo.
- If attribution text needs updating, check PdfSummarizer.js or public/index.html.