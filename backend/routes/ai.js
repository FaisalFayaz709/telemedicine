const express = require('express');
const { analyzeSymptoms } = require('../src/ai/aiDiagnostic');

const router = express.Router();

// @desc    Get AI analysis of symptoms
// @route   POST /api/ai/analyze
// @access  Public (temporarily)
router.post('/analyze', async (req, res) => {
  try {
    const { symptoms } = req.body;
    
    if (!symptoms) {
      return res.status(400).json({ 
        success: false,
        message: 'Symptoms are required' 
      });
    }

    const result = analyzeSymptoms(symptoms);
    res.json({
      success: true,
      data: result
    });
  } catch (err) {
    console.error('AI Analysis Error:', err.message);
    res.status(500).json({ 
      success: false,
      message: 'Error analyzing symptoms',
      error: err.message 
    });
  }
});

module.exports = router; 