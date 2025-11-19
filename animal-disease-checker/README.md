# 🐾 Animal Disease Checker

An AI-powered chatbot application for checking animal diseases through text descriptions and image analysis. Built with React, TypeScript, Express, and OpenAI API.

## Features

- 💬 **Text-based Symptom Analysis**: Describe your animal's symptoms and get AI-powered diagnosis
- 📷 **Image Analysis**: Upload images of your animal for visual health assessment
- 🐕 **Multiple Animal Types**: Support for dogs, cats, horses, livestock, birds, and more
- 🤖 **AI-Powered**: Uses OpenAI GPT-4 and GPT-4 Vision for intelligent analysis
- 🎨 **Beautiful UI**: Modern, responsive design with Tailwind CSS
- ⚡ **Real-time Chat**: Interactive chat interface with instant responses

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for fast development
- Tailwind CSS for styling
- Axios for API communication

### Backend
- Node.js with Express
- OpenAI API (GPT-4 & GPT-4 Vision)
- Multer for file uploads
- CORS enabled

## Prerequisites

- Node.js 18+ installed
- OpenAI API key (get one at https://platform.openai.com/api-keys)

## Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd animal-disease-checker
   ```

2. **Install Frontend Dependencies**
   ```bash
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

4. **Configure OpenAI API Key**
   
   Edit `backend/.env` and add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_actual_openai_api_key_here
   PORT=3001
   ```

## Running the Application

### Start Backend Server (Terminal 1)
```bash
cd backend
npm start
```
The backend will run on http://localhost:3001

### Start Frontend Development Server (Terminal 2)
```bash
npm run dev
```
The frontend will run on http://localhost:5173

## Usage

1. Open your browser and navigate to http://localhost:5173
2. Select your animal type from the dropdown
3. Either:
   - Type symptoms in the text box and click "Send"
   - Click "📷 Upload" to select an image of your animal
   - Or do both for comprehensive analysis
4. Receive AI-powered analysis with:
   - Possible conditions
   - Recommended actions
   - When to seek immediate veterinary care

## Demo Mode

The application works in demo mode without an OpenAI API key, providing sample responses. To enable full AI-powered analysis, add your OpenAI API key to the backend `.env` file.

## API Endpoints

- `GET /api/health` - Health check endpoint
- `POST /api/chat` - Text-based symptom analysis
- `POST /api/analyze-image` - Image upload and analysis

## Important Disclaimer

⚠️ **This application is for informational purposes only and is NOT a substitute for professional veterinary care.** Always consult a licensed veterinarian for accurate diagnosis and treatment of your animals.

## Project Structure

```
animal-disease-checker/
├── backend/
│   ├── server.js          # Express server
│   ├── .env               # Environment variables
│   ├── package.json       # Backend dependencies
│   └── uploads/           # Temporary image storage
├── src/
│   ├── App.tsx            # Main React component
│   ├── services/
│   │   └── api.ts         # API communication
│   ├── types/
│   │   └── index.ts       # TypeScript interfaces
│   └── index.css          # Tailwind styles
├── package.json           # Frontend dependencies
└── README.md
```

## Troubleshooting

### Backend server won't start
- Make sure port 3001 is not in use
- Check that all dependencies are installed: `cd backend && npm install`

### Frontend can't connect to backend
- Ensure backend server is running on port 3001
- Check browser console for CORS errors
- Verify the API_BASE_URL in `src/services/api.ts`

### Image upload fails
- Check file size (max 10MB)
- Ensure file is an image format (jpg, png, gif, webp)
- Verify OpenAI API key is configured

## License

ISC

## Support

For issues or questions, please check:
1. Backend server is running
2. OpenAI API key is configured correctly
3. All dependencies are installed
4. Ports 3001 and 5173 are available
