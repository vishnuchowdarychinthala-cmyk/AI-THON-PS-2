const express = require('express');
const { generateRecommendations } = require('../utils/recommendationEngine');

const router = express.Router();

// Get personalized study recommendations for a student
router.get('/student/:studentId', async (req, res) => {
  try {
    const { studentId } = req.params;

    // In a real implementation, you'd fetch student data and learning patterns
    const recommendations = await generateRecommendations(studentId);

    res.json({
      studentId: studentId,
      recommendations: recommendations
    });
  } catch (error) {
    console.error('Error fetching recommendations:', error);
    res.status(500).json({ error: 'Failed to fetch recommendations' });
  }
});

module.exports = router;
