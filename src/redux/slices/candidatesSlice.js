import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

// Async thunk for generating AI questions
export const generateQuestions = createAsyncThunk(
  'candidates/generateQuestions',
  async (candidateData, { rejectWithValue }) => {
    try {
      const { aiService } = await import('../../services/aiService');
      const questions = await aiService.generateInterviewQuestions(candidateData);
      return questions;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Async thunk for scoring answers
export const scoreAnswer = createAsyncThunk(
  'candidates/scoreAnswer',
  async ({ question, answer }, { rejectWithValue }) => {
    try {
      const { aiService } = await import('../../services/aiService');
      const score = await aiService.scoreAnswer(question, answer);
      return score;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  currentCandidate: {
    id: null,
    name: '',
    email: '',
    phone: '',
    resumeText: '',
    currentQuestionIndex: 0,
    answers: [],
    score: 0,
    status: 'not_started',
    startTime: null,
    timeSpentPerQuestion: [],
    questions: []
  },
  allCandidates: [],
  isInterviewActive: false,
  loading: false,
  error: null
};

const candidatesSlice = createSlice({
  name: 'candidates',
  initialState,
  reducers: {
    createCandidate: (state, action) => {
      const candidateId = uuidv4();
      state.currentCandidate = {
        ...initialState.currentCandidate,
        id: candidateId,
        ...action.payload,
        status: 'not_started'
      };
    },
    
    updateCandidateInfo: (state, action) => {
      state.currentCandidate = {
        ...state.currentCandidate,
        ...action.payload
      };
    },
    
    startInterview: (state) => {
      state.currentCandidate.status = 'in_progress';
      state.currentCandidate.startTime = Date.now();
      state.isInterviewActive = true;
    },
    
    submitAnswer: (state, action) => {
      const { answer, timeSpent } = action.payload;
      state.currentCandidate.answers.push({
        questionIndex: state.currentCandidate.currentQuestionIndex,
        answer,
        timeSpent,
        timestamp: Date.now()
      });
      state.currentCandidate.timeSpentPerQuestion.push(timeSpent);
      state.currentCandidate.currentQuestionIndex += 1;
    },
    
    completeInterview: (state, action) => {
      const { finalScore, summary } = action.payload;
      state.currentCandidate.status = 'completed';
      state.currentCandidate.score = finalScore;
      state.currentCandidate.summary = summary;
      state.currentCandidate.completedAt = Date.now();
      state.isInterviewActive = false;
      
      // Add to all candidates list
      const candidateToSave = { ...state.currentCandidate };
      const existingIndex = state.allCandidates.findIndex(
        c => c.id === candidateToSave.id
      );
      
      if (existingIndex >= 0) {
        state.allCandidates[existingIndex] = candidateToSave;
      } else {
        state.allCandidates.push(candidateToSave);
      }
    },
    
    pauseInterview: (state) => {
      state.isInterviewActive = false;
    },
    
    resumeInterview: (state) => {
      state.isInterviewActive = true;
    },
    
    resetCurrentCandidate: (state) => {
      state.currentCandidate = { ...initialState.currentCandidate };
      state.isInterviewActive = false;
    }
  },
  
  extraReducers: (builder) => {
    builder
      .addCase(generateQuestions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(generateQuestions.fulfilled, (state, action) => {
        state.loading = false;
        state.currentCandidate.questions = action.payload;
      })
      .addCase(generateQuestions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(scoreAnswer.fulfilled, (state, action) => {
        const lastAnswerIndex = state.currentCandidate.answers.length - 1;
        if (lastAnswerIndex >= 0) {
          state.currentCandidate.answers[lastAnswerIndex].score = action.payload;
        }
      });
  }
});

export const {
  createCandidate,
  updateCandidateInfo,
  startInterview,
  submitAnswer,
  completeInterview,
  pauseInterview,
  resumeInterview,
  resetCurrentCandidate
} = candidatesSlice.actions;

export default candidatesSlice.reducer;