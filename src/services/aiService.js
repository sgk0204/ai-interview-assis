import OpenAI from 'openai';
import { GoogleGenerativeAI } from '@google/generative-ai';

class AIService {
  constructor() {
    // Initialize AI services only if API keys are available
    if (process.env.REACT_APP_OPENAI_API_KEY) {
      this.openai = new OpenAI({
        apiKey: process.env.REACT_APP_OPENAI_API_KEY,
        dangerouslyAllowBrowser: true
      });
    }
    
    if (process.env.REACT_APP_GEMINI_API_KEY) {
      this.gemini = new GoogleGenerativeAI(
        process.env.REACT_APP_GEMINI_API_KEY
      );
      this.geminiModel = this.gemini.getGenerativeModel({ model: "gemini-pro" });
    }
  }

  async generateInterviewQuestions(candidateData) {
    const prompt = `
      Generate 6 interview questions for a Full Stack Developer (React/Node.js) role based on this candidate's resume:
      
      Resume: ${candidateData.resumeText || 'No resume text available'}
      Name: ${candidateData.name || 'Not provided'}
      
      Requirements:
      - 2 Easy questions (20 seconds each) - Basic concepts
      - 2 Medium questions (60 seconds each) - Intermediate concepts
      - 2 Hard questions (120 seconds each) - Advanced concepts
      
      Return as JSON array with format:
      [
        {
          "id": 1,
          "difficulty": "easy",
          "question": "What is React and why is it popular?",
          "expectedKeywords": ["component", "virtual DOM", "library"],
          "maxScore": 10
        }
      ]
    `;

    try {
      // Try Gemini first if available
      if (this.geminiModel) {
        const result = await this.geminiModel.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        
        // Extract JSON from response
        const jsonMatch = text.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0]);
        }
      }
      
      // Fallback to OpenAI if Gemini fails
      if (this.openai) {
        return await this.generateQuestionsOpenAI(candidateData);
      }

      // If no AI service available, return default questions
      return this.getDefaultQuestions();
      
    } catch (error) {
      console.warn('AI question generation failed:', error);
      return this.getDefaultQuestions();
    }
  }

  async generateQuestionsOpenAI(candidateData) {
    try {
      const completion = await this.openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an expert technical interviewer. Generate interview questions based on candidate's resume."
          },
          {
            role: "user",
            content: `Generate 6 interview questions for Full Stack Developer role. Return as JSON array.`
          }
        ],
        temperature: 0.7,
      });

      const response = completion.choices[0].message.content;
      // Try to parse JSON response
      const jsonMatch = response.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      return this.getDefaultQuestions();
    } catch (error) {
      console.warn('OpenAI failed:', error);
      return this.getDefaultQuestions();
    }
  }

  async scoreAnswer(question, answer) {
    if (!answer || answer.trim().length === 0) {
      return 0;
    }

    const prompt = `
      Question: ${question.question}
      Answer: ${answer}
      Expected Keywords: ${question.expectedKeywords?.join(', ') || 'N/A'}
      
      Score this answer from 0-${question.maxScore} based on:
      - Technical accuracy
      - Completeness
      - Use of expected keywords
      - Overall relevance
      
      Return only a numeric score between 0 and ${question.maxScore}.
    `;

    try {
      if (this.geminiModel) {
        const result = await this.geminiModel.generateContent(prompt);
        const response = await result.response;
        const text = response.text().trim();
        const score = parseInt(text.match(/\d+/)?.[0] || '0');
        return Math.min(Math.max(score, 0), question.maxScore);
      }
      
      if (this.openai) {
        const completion = await this.openai.chat.completions.create({
          model: "gpt-3.5-turbo",
          messages: [
            { role: "user", content: prompt }
          ],
          temperature: 0.3,
        });
        
        const text = completion.choices[0].message.content.trim();
        const score = parseInt(text.match(/\d+/)?.[0] || '0');
        return Math.min(Math.max(score, 0), question.maxScore);
      }
      
      // Fallback scoring logic
      return this.basicScoreAnswer(question, answer);
      
    } catch (error) {
      console.warn('AI scoring failed:', error);
      return this.basicScoreAnswer(question, answer);
    }
  }

  basicScoreAnswer(question, answer) {
    // Basic scoring algorithm when AI is not available
    const answerWords = answer.toLowerCase().split(/\s+/);
    const expectedKeywords = question.expectedKeywords || [];
    
    let score = 0;
    let keywordMatches = 0;
    
    expectedKeywords.forEach(keyword => {
      if (answerWords.some(word => word.includes(keyword.toLowerCase()))) {
        keywordMatches++;
      }
    });
    
    // Base score from keyword matching
    score += (keywordMatches / Math.max(expectedKeywords.length, 1)) * (question.maxScore * 0.6);
    
    // Length bonus (comprehensive answers)
    if (answer.length > 50) score += question.maxScore * 0.2;
    if (answer.length > 150) score += question.maxScore * 0.2;
    
    return Math.min(Math.round(score), question.maxScore);
  }

  async generateFinalSummary(candidateData, answers) {
    const prompt = `
      Create a brief interview summary for:
      Candidate: ${candidateData.name}
      Total Score: ${candidateData.score}
      Questions answered: ${answers.length}/6
      
      Provide a 2-3 sentence professional summary of their performance.
    `;

    try {
      if (this.geminiModel) {
        const result = await this.geminiModel.generateContent(prompt);
        const response = await result.response;
        return response.text();
      }
      
      if (this.openai) {
        const completion = await this.openai.chat.completions.create({
          model: "gpt-3.5-turbo",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.7,
        });
        return completion.choices[0].message.content;
      }
      
      return this.getDefaultSummary(candidateData);
      
    } catch (error) {
      console.warn('Summary generation failed:', error);
      return this.getDefaultSummary(candidateData);
    }
  }

  getDefaultQuestions() {
    return [
      {
        id: 1,
        difficulty: "easy",
        question: "What is React and why is it popular for building user interfaces?",
        expectedKeywords: ["component", "virtual DOM", "library", "reusable"],
        maxScore: 10
      },
      {
        id: 2,
        difficulty: "easy", 
        question: "Explain the difference between HTML, CSS, and JavaScript.",
        expectedKeywords: ["structure", "styling", "behavior", "markup"],
        maxScore: 10
      },
      {
        id: 3,
        difficulty: "medium",
        question: "How do you manage state in a React application? Explain different approaches.",
        expectedKeywords: ["useState", "Redux", "context", "props"],
        maxScore: 15
      },
      {
        id: 4,
        difficulty: "medium",
        question: "What is the difference between SQL and NoSQL databases? When would you use each?",
        expectedKeywords: ["relational", "document", "schema", "scalability"],
        maxScore: 15
      },
      {
        id: 5,
        difficulty: "hard",
        question: "Explain how you would optimize a React application for performance.",
        expectedKeywords: ["memoization", "lazy loading", "code splitting", "virtual DOM"],
        maxScore: 20
      },
      {
        id: 6,
        difficulty: "hard",
        question: "Design a system architecture for a scalable web application. What components would you include?",
        expectedKeywords: ["load balancer", "database", "caching", "microservices", "API"],
        maxScore: 20
      }
    ];
  }

  getDefaultSummary(candidateData) {
    const score = candidateData.score || 0;
    const percentage = Math.round((score / 90) * 100);
    
    if (percentage >= 80) {
      return `Excellent performance with ${score}/90 points (${percentage}%). Strong technical knowledge and comprehensive answers.`;
    } else if (percentage >= 60) {
      return `Good performance with ${score}/90 points (${percentage}%). Solid understanding with room for improvement in some areas.`;
    } else {
      return `${score}/90 points (${percentage}%). Shows basic understanding but needs development in several technical areas.`;
    }
  }
}

export const aiService = new AIService();