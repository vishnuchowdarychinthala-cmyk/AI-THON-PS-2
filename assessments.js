const express = require('express');
const { generateAssessment } = require('../utils/assessmentGenerator');

const router = express.Router();

// In-memory storage for assessments (in production, use a database)
let assessments = [];

// Generate assessment from document
router.post('/generate/:documentId', async (req, res) => {
  try {
    const { documentId } = req.params;
    const { questionCount = 10, difficulty = 'medium' } = req.body;

    // In a real implementation, you'd fetch the document from the database
    // For now, we'll assume the document exists and has been processed
    const assessment = await generateAssessment(documentId, questionCount, difficulty);

    assessments.push(assessment);

    res.json({
      message: 'Assessment generated successfully',
      assessment: assessment
    });
  } catch (error) {
    console.error('Error generating assessment:', error);
    res.status(500).json({ error: 'Failed to generate assessment' });
  }
});

// Get all assessments
router.get('/', (req, res) => {
  res.json(assessments);
});

// Get specific assessment
router.get('/:id', (req, res) => {
  const assessment = assessments.find(ass => ass.id === req.params.id);
  if (!assessment) {
    return res.status(404).json({ error: 'Assessment not found' });
  }
  res.json(assessment);
});

// Submit assessment answers
router.post('/:id/submit', (req, res) => {
  try {
    const { id } = req.params;
    const { answers, studentId } = req.body;

    const assessment = assessments.find(ass => ass.id === id);
    if (!assessment) {
      return res.status(404).json({ error: 'Assessment not found' });
    }

    // Calculate score
    let correctAnswers = 0;
    const results = assessment.questions.map((question, index) => {
      const isCorrect = answers[index] === question.correctAnswer;
      if (isCorrect) correctAnswers++;
      return {
        questionId: question.id,
        correct: isCorrect,
        userAnswer: answers[index],
        correctAnswer: question.correctAnswer
      };
    });

    const score = (correctAnswers / assessment.questions.length) * 100;

    const submission = {
      assessmentId: id,
      studentId: studentId || 'anonymous',
      answers: answers,
      results: results,
      score: score,
      submittedAt: new Date()
    };

    // Store submission (in production, save to database)
    if (!assessment.submissions) {
      assessment.submissions = [];
    }
    assessment.submissions.push(submission);

    res.json({
      message: 'Assessment submitted successfully',
      score: score,
      results: results
    });
  } catch (error) {
    console.error('Error submitting assessment:', error);
    res.status(500).json({ error: 'Failed to submit assessment' });
  }
});

module.exports = router;
