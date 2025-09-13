const fs = require('fs');
const pdfParse = require('pdf-parse');
const path = require('path');

async function processDocument(filePath) {
  try {
    const fileExtension = path.extname(filePath).toLowerCase();

    let content = '';

    if (fileExtension === '.pdf') {
      // Process PDF file
      const dataBuffer = fs.readFileSync(filePath);
      const data = await pdfParse(dataBuffer);
      content = data.text;
    } else if (fileExtension === '.txt') {
      // Process text file
      content = fs.readFileSync(filePath, 'utf8');
    } else if (fileExtension === '.doc' || fileExtension === '.docx') {
      // For DOC/DOCX, we'll provide a placeholder
      // In a real implementation, you'd use a library like mammoth or officeparser
      content = 'Document content extraction for DOC/DOCX files would be implemented here using appropriate libraries.';
    } else {
      throw new Error('Unsupported file type');
    }

    // Basic text processing and cleaning
    const processedContent = {
      rawText: content,
      wordCount: content.split(/\s+/).length,
      paragraphs: content.split('\n\n').filter(p => p.trim().length > 0),
      topics: extractTopics(content),
      summary: generateSummary(content)
    };

    return processedContent;
  } catch (error) {
    console.error('Error processing document:', error);
    throw new Error('Failed to process document');
  }
}

function extractTopics(text) {
  // Simple topic extraction based on common educational keywords
  const topics = [];
  const topicKeywords = {
    'Mathematics': ['math', 'algebra', 'geometry', 'calculus', 'equation'],
    'Science': ['physics', 'chemistry', 'biology', 'experiment', 'theory'],
    'History': ['history', 'civilization', 'war', 'revolution', 'ancient'],
    'Literature': ['literature', 'novel', 'poetry', 'author', 'character'],
    'Computer Science': ['programming', 'algorithm', 'data', 'computer', 'software']
  };

  const lowerText = text.toLowerCase();

  for (const [topic, keywords] of Object.entries(topicKeywords)) {
    const matches = keywords.filter(keyword => lowerText.includes(keyword));
    if (matches.length > 0) {
      topics.push({
        topic: topic,
        relevance: matches.length
      });
    }
  }

  return topics.sort((a, b) => b.relevance - a.relevance);
}

function generateSummary(text) {
  // Simple extractive summarization
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const wordCount = text.split(/\s+/).length;

  // Return first few sentences as summary
  const summaryLength = Math.min(3, sentences.length);
  return sentences.slice(0, summaryLength).join('. ') + '.';
}

module.exports = {
  processDocument
};
