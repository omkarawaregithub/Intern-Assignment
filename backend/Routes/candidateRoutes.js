import express from 'express';
import multer from 'multer';
import path from 'path';
import Candidate from '../Models/Candidate.js';

const router = express.Router();

// Ensure uploads folder exists
import fs from 'fs';
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

// Configure Multer for resume upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'application/pdf') cb(null, true);
  else cb(new Error('Only PDF files are allowed'), false);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
});

// ✅ POST route to handle candidate submission
router.post('/submit', upload.single('resume'), async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      positionAppliedFor,
      currentPosition,
      experienceYears,
    } = req.body;

    if (!req.file)
      return res.status(400).json({ message: 'Resume upload required' });

    // Create new candidate document
    const candidate = new Candidate({
      firstName,
      lastName,
      positionAppliedFor,
      currentPosition,
      experienceYears,
      resumePath: req.file.path,
    });

    await candidate.save();
    res.status(201).json({ message: 'Candidate saved successfully', id: candidate._id });
  } catch (error) {
    console.error('❌ Error saving candidate:', error);
    res.status(500).json({ message: 'Server error while saving candidate' });
  }
});

// ✅ Test route
router.get('/', (req, res) => {
  res.send('Candidate API working properly');
});

export default router;
