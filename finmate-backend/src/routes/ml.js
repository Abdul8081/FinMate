const express = require('express');
const router = express.Router();
const axios = require('axios');
const multer = require('multer');
const FormData = require('form-data');

// Configure multer for file uploads (store in memory)
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB max
  },
});

/**
 * @route   POST /api/ml/predict
 * @desc    Proxy route to Flask ML server for transaction categorization
 * @access  Public (you can add protect middleware if needed)
 */
router.post('/predict', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ 
        error: 'No file uploaded',
        message: 'Please upload a CSV or Excel file'
      });
    }

    console.log('📥 Received file for ML prediction:');
    console.log('   - Filename:', req.file.originalname);
    console.log('   - Size:', (req.file.size / 1024).toFixed(2), 'KB');
    console.log('   - MIME type:', req.file.mimetype);

    // Validate file type
    const validMimeTypes = [
      'text/csv',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ];

    if (!validMimeTypes.includes(req.file.mimetype) && 
        !req.file.originalname.match(/\.(csv|xlsx|xls)$/i)) {
      return res.status(400).json({
        error: 'Invalid file type',
        message: 'Please upload a CSV or Excel file (.csv, .xlsx, .xls)',
      });
    }

    // Create form data to send to Flask
    const formData = new FormData();
    formData.append('file', req.file.buffer, {
      filename: req.file.originalname,
      contentType: req.file.mimetype,
    });

    console.log('🤖 Forwarding to Flask ML server at http://127.0.0.1:6000/predict');

    // Forward to Flask ML server
    const mlResponse = await axios.post(
      'http://127.0.0.1:6000/predict',
      formData,
      {
        headers: {
          ...formData.getHeaders(),
        },
        maxContentLength: Infinity,
        maxBodyLength: Infinity,
        timeout: 60000, // 60 seconds timeout
      }
    );

    console.log('✅ ML prediction successful:', mlResponse.data.length, 'transactions predicted');

    // Return ML predictions
    res.json(mlResponse.data);
    
  } catch (error) {
    console.error('❌ ML prediction error:', error.message);
    
    // Handle specific errors
    if (error.code === 'ECONNREFUSED') {
      return res.status(503).json({
        error: 'ML model server not running',
        message: 'Please start the Flask server on port 6000',
        details: 'Run: python main.py in the Model folder',
      });
    }

    if (error.code === 'ETIMEDOUT') {
      return res.status(504).json({
        error: 'Request timeout',
        message: 'The ML model took too long to respond',
      });
    }

    if (error.response) {
      // Flask server returned an error
      return res.status(error.response.status || 500).json({
        error: 'ML prediction failed',
        message: error.response.data?.error || error.message,
        details: error.response.data,
      });
    }

    // Generic error
    res.status(500).json({
      error: 'ML prediction failed',
      message: error.message,
    });
  }
});

/**
 * @route   GET /api/ml/health
 * @desc    Check if ML server is running
 * @access  Public
 */
router.get('/health', async (req, res) => {
  try {
    const response = await axios.get('http://127.0.0.1:6000/health', {
      timeout: 5000,
    });
    
    res.json({
      status: 'connected',
      mlServer: response.data,
    });
  } catch (error) {
    res.status(503).json({
      status: 'disconnected',
      error: 'ML server not reachable',
      message: error.message,
    });
  }
});

module.exports = router;
