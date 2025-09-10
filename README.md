# PDF Summarizer

A lightweight React web app to upload a PDF and generate a quick summary directly in the browser. It extracts text client‑side using pdf.js, displays basic document metadata, and renders a preview of the first page.

## Features
- **Drag-and-drop upload**: Drop a PDF or click to browse
- **Client-side parsing**: No server required for text extraction
- **PDF preview**: Renders the first page of the document
- **Metadata display**: Shows title, author, and page count
- **Quick summary**: Simple heuristic (first few sentences) for a fast overview

## Getting started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm start
   ```
3. Open your browser at http://localhost:3000 and drag a PDF into the dropzone.

## Tech stack
- **React 18** with Create React App (react-scripts)
- **pdf.js** via `react-pdf` / `pdfjs-dist`

## Notes
- Only PDF files are supported.
- The summary is a basic heuristic and may not capture all key insights.