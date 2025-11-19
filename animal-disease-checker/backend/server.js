import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import OpenAI from 'openai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, 'uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  }
});

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'demo-key'
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Animal Disease Checker API is running' });
});

app.post('/api/chat', async (req, res) => {
  try {
    const { message, animalType } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'demo-key' || process.env.OPENAI_API_KEY === 'sk-demo-key-replace-with-real-key') {
      return res.json({
        response: `🔍 **Analysis for ${animalType || 'your animal'}:**\n\n` +
          `Based on the symptoms you described: "${message}"\n\n` +
          `**Possible Conditions:**\n` +
          `• Condition 1: Common infection or inflammation\n` +
          `• Condition 2: Dietary issues\n` +
          `• Condition 3: Environmental factors\n\n` +
          `**Recommended Actions:**\n` +
          `1. Monitor symptoms closely for 24-48 hours\n` +
          `2. Ensure adequate hydration and rest\n` +
          `3. Keep the animal in a comfortable environment\n` +
          `4. Consult a veterinarian if symptoms worsen\n\n` +
          `**⚠️ Important:** This is a demo response. Please add your OpenAI API key to get AI-powered diagnosis.\n\n` +
          `**Disclaimer:** This is not a substitute for professional veterinary care. Always consult a licensed veterinarian for accurate diagnosis and treatment.`,
        isDemo: true
      });
    }

    const systemPrompt = `You are an expert veterinary assistant specializing in animal disease diagnosis. 
Your role is to analyze symptoms and provide helpful information about possible conditions and recommended actions.

Guidelines:
- Be professional, empathetic, and clear
- Provide possible conditions based on symptoms
- Suggest practical care recommendations
- Always emphasize the importance of consulting a licensed veterinarian
- Include a disclaimer that this is informational only
- Format responses with clear sections: Possible Conditions, Recommended Actions, and When to Seek Immediate Care
- Use bullet points and clear formatting`;

    const userPrompt = `Animal Type: ${animalType || 'Not specified'}
Symptoms/Concern: ${message}

Please provide a detailed analysis including possible conditions, recommended actions, and when to seek immediate veterinary care.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      temperature: 0.7,
      max_tokens: 1000
    });

    const response = completion.choices[0].message.content;

    res.json({ 
      response: response + '\n\n**⚠️ Disclaimer:** This information is for educational purposes only and is not a substitute for professional veterinary care. Always consult a licensed veterinarian for accurate diagnosis and treatment.',
      isDemo: false
    });

  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ 
      error: 'Failed to process your request',
      details: error.message 
    });
  }
});

app.post('/api/analyze-image', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file uploaded' });
    }

    const { animalType, additionalInfo } = req.body;
    const imagePath = req.file.path;

    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'demo-key' || process.env.OPENAI_API_KEY === 'sk-demo-key-replace-with-real-key') {
      fs.unlinkSync(imagePath);
      
      return res.json({
        response: `🔍 **Image Analysis for ${animalType || 'your animal'}:**\n\n` +
          `I've received your image${additionalInfo ? ` with note: "${additionalInfo}"` : ''}.\n\n` +
          `**Visual Assessment (Demo Mode):**\n` +
          `• Image received and processed successfully\n` +
          `• Unable to perform AI analysis without OpenAI API key\n\n` +
          `**What I would analyze with AI:**\n` +
          `• Visible symptoms or abnormalities\n` +
          `• Skin conditions, lesions, or discoloration\n` +
          `• Behavioral indicators\n` +
          `• Physical abnormalities\n\n` +
          `**Next Steps:**\n` +
          `1. Add your OpenAI API key to enable AI-powered image analysis\n` +
          `2. Consult with a veterinarian for professional diagnosis\n` +
          `3. Take additional photos from different angles if needed\n\n` +
          `**⚠️ Important:** This is a demo response. Please add your OpenAI API key to get AI-powered image analysis.\n\n` +
          `**Disclaimer:** Image analysis is not a substitute for professional veterinary examination. Always consult a licensed veterinarian.`,
        isDemo: true
      });
    }

    const imageBuffer = fs.readFileSync(imagePath);
    const base64Image = imageBuffer.toString('base64');
    const imageUrl = `data:${req.file.mimetype};base64,${base64Image}`;

    const systemPrompt = `You are an expert veterinary assistant with image analysis capabilities. 
Analyze animal images to identify visible symptoms, conditions, or health concerns.

Guidelines:
- Describe what you observe in the image
- Identify any visible symptoms or abnormalities
- Suggest possible conditions based on visual evidence
- Provide care recommendations
- Emphasize the need for professional veterinary examination
- Be cautious and professional in your assessment`;

    const userPrompt = `Animal Type: ${animalType || 'Not specified'}
${additionalInfo ? `Additional Information: ${additionalInfo}` : ''}

Please analyze this image and provide:
1. Description of what you observe
2. Any visible symptoms or concerns
3. Possible conditions
4. Recommended actions
5. When to seek immediate veterinary care`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4-vision-preview",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: systemPrompt + "\n\n" + userPrompt },
            {
              type: "image_url",
              image_url: {
                url: imageUrl,
                detail: "high"
              }
            }
          ]
        }
      ],
      max_tokens: 1500
    });

    const response = completion.choices[0].message.content;

    fs.unlinkSync(imagePath);

    res.json({ 
      response: response + '\n\n**⚠️ Disclaimer:** Image analysis is for informational purposes only and is not a substitute for professional veterinary examination. Always consult a licensed veterinarian for accurate diagnosis and treatment.',
      isDemo: false
    });

  } catch (error) {
    console.error('Image analysis error:', error);
    
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    
    res.status(500).json({ 
      error: 'Failed to analyze image',
      details: error.message 
    });
  }
});

app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    details: err.message 
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Animal Disease Checker API running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'demo-key' || process.env.OPENAI_API_KEY === 'sk-demo-key-replace-with-real-key') {
    console.log('⚠️  Warning: OpenAI API key not configured. Running in demo mode.');
    console.log('   Add your API key to backend/.env file');
  }
});
