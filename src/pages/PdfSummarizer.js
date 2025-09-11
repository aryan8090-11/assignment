import React, { useState, useRef } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import './PdfSummarizer.css';

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;

const PdfSummarizer = () => {
  const [file, setFile] = useState(null);
  const [numPages, setNumPages] = useState(null);
  const [pageNumber] = useState(1);
  const [text, setText] = useState('');
  const [summary, setSummary] = useState('');
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef(null);

  // Common handler to process a PDF file
  const processPdfFile = async (selectedFile) => {
    if (!selectedFile) return;
    setFile(selectedFile);

    const reader = new FileReader();
    reader.onload = async (e) => {
      const buffer = e.target.result;
      const typedArray = new Uint8Array(buffer);
      const pdf = await pdfjs.getDocument(typedArray).promise;
      let fullText = '';

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const pageText = await page.getTextContent();
        const pageString = pageText.items.map((item) => item.str).join('\n');
        fullText += pageString + '\n';
      }

      setText(fullText);

      const pdfInfo = await pdf.getMetadata();
      setTitle(pdfInfo.info?.Title || 'Unknown Title');
      setAuthor(pdfInfo.info?.Author || 'Unknown Author');
      setNumPages(pdf.numPages);
    };

    reader.readAsArrayBuffer(selectedFile);
  };

  // Handle file input change
  const onFileChange = (event) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      processPdfFile(selectedFile);
    }
  };

  // Drag-and-drop handlers
  const onDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const onDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const onDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFiles = e.dataTransfer?.files;
    if (droppedFiles && droppedFiles.length > 0) {
      const firstFile = droppedFiles[0];
      if (firstFile.type === 'application/pdf') {
        processPdfFile(firstFile);
      }
      // Clear data to avoid issues on some browsers
      e.dataTransfer.clearData();
    }
  };

  const summarizeText = async () => {
    const sentences = text.split(/[.!?]/).map(s => s.trim()).filter(Boolean);
    const summaryText = sentences.slice(0, 3).join('. ') + (sentences.length ? '.' : '');
    setSummary(summaryText);
  };

  return (
    <div className="container">
      <h1>PDF Summarizer</h1>

      {/* Dropzone + hidden input */}
      <div
        className={`dropzone ${isDragging ? 'dragging' : ''}`}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={() => fileInputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click();
        }}
      >
        <p><strong>Drag & drop</strong> a PDF here, or <span className="browse-link">click to browse</span></p>
        <p className="hint">Only PDF files are supported</p>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf"
        className="file-input"
        onChange={onFileChange}
      />

      {file && (
        <div className="pdf-info">
          <h3>PDF Information</h3>
          <p><strong>Title:</strong> {title}</p>
          <p><strong>Author:</strong> {author}</p>
          <p><strong>Number of Pages:</strong> {numPages}</p>
          <Document file={file} onLoadSuccess={({ numPages }) => setNumPages(numPages)}>
            <Page pageNumber={pageNumber} />
          </Document>
        </div>
      )}

      <button className="button" onClick={summarizeText} disabled={!file}>Summarize</button>

      <div className="summary">
        <h3>Summary</h3>
        <p>{summary}</p>
      </div>

      <div className="footer">
        <div className="footer-text">
          Developed by <a href="https://github.com/aryan8090-11/" target="_blank" rel="noopener noreferrer">Aryan Srivastava</a>
        </div>
      </div>
    </div>
  );
};

export default PdfSummarizer;