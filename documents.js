const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');
const { processDocument } = require('../utils/pdfProcessor');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueId = uuidv4();
    const extension = path.extname(file.originalname);
    cb(null, `${uniqueId}${extension}`);
  }
});

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['.pdf', '.txt', '.doc', '.docx'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF, TXT, DOC, and DOCX files are allowed.'));
    }
  },
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  }
});

// In-memory storage for documents (in production, use a database)
let documents = [];

// Upload document
router.post('/upload', upload.single('document'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const documentId = path.parse(req.file.filename).name;
    const document = {
      id: documentId,
      originalName: req.file.originalname,
      filename: req.file.filename,
      path: req.file.path,
      size: req.file.size,
      uploadDate: new Date(),
      processed: false
    };

    // Process the document
    const processedContent = await processDocument(req.file.path);
    document.content = processedContent;
    document.processed = true;

    documents.push(document);

    res.json({
      message: 'Document uploaded and processed successfully',
      document: {
        id: document.id,
        originalName: document.originalName,
        processed: document.processed
      }
    });
  } catch (error) {
    console.error('Error uploading document:', error);
    res.status(500).json({ error: 'Failed to upload and process document' });
  }
});

// Get all documents
router.get('/', (req, res) => {
  const documentList = documents.map(doc => ({
    id: doc.id,
    originalName: doc.originalName,
    uploadDate: doc.uploadDate,
    processed: doc.processed
  }));
  res.json(documentList);
});

// Get specific document
router.get('/:id', (req, res) => {
  const document = documents.find(doc => doc.id === req.params.id);
  if (!document) {
    return res.status(404).json({ error: 'Document not found' });
  }
  res.json({
    id: document.id,
    originalName: document.originalName,
    uploadDate: document.uploadDate,
    processed: document.processed,
    content: document.content
  });
});

module.exports = router;
