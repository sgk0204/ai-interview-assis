# Complete Implementation README

## AI-Powered Interview Assistant

A comprehensive React application that conducts AI-powered technical interviews with real-time scoring and candidate management.

### 🎯 Project Overview

This application implements the Swipe Internship Assignment requirements:
- **Interviewee Tab**: Resume upload, chat-based interview, timer system
- **Interviewer Dashboard**: Candidate management, scoring, analytics
- **Persistent Data**: Local storage with session recovery
- **AI Integration**: Question generation and answer scoring

### 🏗️ Architecture

#### Tech Stack
- **Frontend**: React 18, TypeScript
- **State Management**: Redux Toolkit with Redux Persist
- **UI Framework**: Ant Design
- **File Processing**: PDF.js, Mammoth
- **AI Services**: OpenAI GPT-3.5, Google Gemini Pro
- **Styling**: CSS3 with responsive design

#### Key Features
- ✅ PDF/DOCX resume parsing with text extraction
- ✅ AI-powered question generation (6 questions: 2 Easy, 2 Medium, 2 Hard)
- ✅ Real-time countdown timers (20s/60s/120s per difficulty)
- ✅ Chat interface with bot and candidate messages
- ✅ Auto-submit on timeout
- ✅ Pause/Resume functionality
- ✅ Welcome Back modal for interrupted sessions
- ✅ Comprehensive candidate dashboard with search/filter
- ✅ Detailed candidate profiles with scoring breakdown
- ✅ Data export functionality
- ✅ Responsive design for all devices

### 📁 Project Structure

```
ai-interview-assistant/
├── src/
│   ├── components/
│   │   ├── IntervieweeTab/
│   │   │   ├── IntervieweeTab.js
│   │   │   ├── ResumeUpload.js
│   │   │   ├── CandidateInfoForm.js
│   │   │   ├── ChatInterface.js
│   │   │   ├── TimerComponent.js
│   │   │   └── ProgressIndicator.js
│   │   ├── InterviewerTab/
│   │   │   ├── InterviewerTab.js
│   │   │   ├── CandidatesList.js
│   │   │   ├── CandidateDetails.js
│   │   │   └── SearchAndFilter.js
│   │   ├── Common/
│   │   │   ├── ErrorBoundary.js
│   │   │   ├── LoadingSpinner.js
│   │   │   ├── WelcomeBackModal.js
│   │   │   └── NotificationSystem.js
│   │   └── Layout/
│   │       └── MainLayout.js
│   ├── redux/
│   │   ├── store.js
│   │   └── slices/
│   │       ├── candidatesSlice.js
│   │       ├── interviewSlice.js
│   │       └── uiSlice.js
│   ├── services/
│   │   ├── aiService.js
│   │   ├── fileService.js
│   │   └── persistenceService.js
│   ├── utils/
│   │   ├── constants.js
│   │   └── helpers.js
│   ├── styles/
│   │   └── globals.css
│   └── App.js
├── public/
├── package.json
└── README.md
```

### 🚀 Installation & Setup

1. **Clone the repository:**
```bash
git clone https://github.com/sgk0204/Ai-interview-assistant.git
cd ai-interview-assistant
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up environment variables:**
Create a `.env` file in the root directory:
```env
REACT_APP_OPENAI_API_KEY=your_openai_api_key
REACT_APP_GEMINI_API_KEY=your_gemini_api_key
REACT_APP_MAX_FILE_SIZE=10485760
REACT_APP_SUPPORTED_FORMATS=.pdf,.docx
REACT_APP_INTERVIEW_TIME_LIMITS=20,60,120
REACT_APP_QUESTION_COUNT=6
REACT_APP_DEBUG_MODE=true
```

4. **Start the development server:**
```bash
npm start
```

The application will be available at `http://localhost:3000`

### 📝 Implementation Details

#### Interview Flow
1. **Resume Upload**: Drag-and-drop PDF/DOCX files
2. **Information Extraction**: Auto-extract name, email, phone
3. **Profile Completion**: Fill missing information
4. **AI Question Generation**: Generate 6 difficulty-based questions
5. **Timed Interview**: Answer questions with countdown timers
6. **Auto-Submission**: Submit answers when time expires
7. **Scoring & Summary**: AI-powered final evaluation

#### Data Persistence
- **Redux Persist**: Automatic state persistence
- **Local Storage**: Session recovery on browser refresh
- **Welcome Back Modal**: Resume interrupted interviews
- **Export Functionality**: Download candidate data as JSON

#### AI Integration
- **Dual AI Support**: OpenAI GPT-3.5 with Gemini fallback
- **Question Generation**: Context-aware based on resume
- **Answer Scoring**: Automated evaluation with keyword matching
- **Summary Generation**: AI-powered candidate assessment

### 🔧 Configuration

#### AI Service Configuration
The application supports both OpenAI and Google Gemini:
- Primary: Google Gemini Pro (cost-effective)
- Fallback: OpenAI GPT-3.5 (when Gemini fails)

#### Timer Configuration
- Easy Questions: 20 seconds
- Medium Questions: 60 seconds  
- Hard Questions: 120 seconds

#### File Upload Limits
- Maximum file size: 10MB
- Supported formats: PDF, DOCX


### 📊 Dashboard Features

#### Candidate Management
- **List View**: Sortable table with pagination
- **Detailed View**: Complete interview breakdown
- **Export Data**: JSON download for external analysis

#### Analytics
- **Statistics Cards**: Total candidates, completion rates
- **Score Distribution**: Visual performance metrics
- **Time Tracking**: Interview duration analysis
- **Progress Monitoring**: Real-time interview status

### 🔒 Security & Performance

#### Security Measures
- **Client-side Processing**: No server data storage
- **API Key Protection**: Environment variable configuration
- **Input Validation**: Comprehensive form validation
- **File Type Checking**: Restricted upload formats

#### Performance Optimizations
- **Code Splitting**: Lazy loading for better performance
- **Memoization**: React.memo for component optimization
- **Debounced Search**: Efficient filtering operations
- **Virtualization Ready**: Large dataset handling


### 🚢 Deployment

#### Build for Production
```bash
npm run build
```

#### Deployment Options
- **Vercel**: Recommended for React apps
- **Netlify**: Alternative with easy setup
