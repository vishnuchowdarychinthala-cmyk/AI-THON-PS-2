const express = require('express');
const { calculateAnalytics } = require('../utils/analyticsCalculator');

const router = express.Router();

// Get analytics for a student
router.get('/student/:studentId', (req, res) => {
  try {
    const { studentId } = req.params;

    // In a real implementation, you'd fetch data from the database
    // For now, we'll generate mock analytics
    const analytics = calculateAnalytics(studentId);

    res.json(analytics);
  } catch (error) {
    console.error('Error fetching analytics:', error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

// Get overall system analytics
router.get('/system', (req, res) => {
  try {
    // Mock system-wide analytics
    const systemAnalytics = {
      totalStudents: 150,
      totalDocuments: 45,
      totalAssessments: 320,
      averageScore: 78.5,
      completionRate: 85.2,
      popularTopics: [
        { topic: 'Mathematics', count: 120 },
        { topic: 'Science', count: 95 },
        { topic: 'History', count: 75 },
        { topic: 'Literature', count: 60 }
      ],
      performanceTrends: [
        { date: '2024-01-01', averageScore: 75.2 },
        { date: '2024-01-08', averageScore: 76.8 },
        { date: '2024-01-15', averageScore: 79.1 },
        { date: '2024-01-22', averageScore: 78.5 }
      ]
    };

    res.json(systemAnalytics);
  } catch (error) {
    console.error('Error fetching system analytics:', error);
    res.status(500).json({ error: 'Failed to fetch system analytics' });
  }
});

// Get assessment performance data
router.get('/assessments/:assessmentId', (req, res) => {
  try {
    const { assessmentId } = req.params;

    // Mock assessment-specific analytics
    const assessmentAnalytics = {
      assessmentId: assessmentId,
      totalAttempts: 45,
      averageScore: 82.3,
      highestScore: 98,
      lowestScore: 45,
      scoreDistribution: {
        '90-100': 12,
        '80-89': 18,
        '70-79': 10,
        '60-69': 3,
        '0-59': 2
      },
      questionAnalytics: [
        {
          questionId: 'q1',
          correctPercentage: 85,
          commonWrongAnswers: ['B', 'C']
        },
        {
          questionId: 'q2',
          correctPercentage: 92,
          commonWrongAnswers: ['A']
        }
      ]
    };

    res.json(assessmentAnalytics);
  } catch (error) {
    console.error('Error fetching assessment analytics:', error);
    res.status(500).json({ error: 'Failed to fetch assessment analytics' });
  }
});

module.exports = router;
