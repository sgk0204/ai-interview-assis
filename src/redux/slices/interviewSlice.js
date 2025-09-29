import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentQuestion: null,
  timer: {
    timeLeft: 0,
    isRunning: false,
    isPaused: false,
    totalTime: 0
  },
  questionDifficulties: {
    easy: { time: 20, count: 2 },
    medium: { time: 60, count: 2 },
    hard: { time: 120, count: 2 }
  }
};

const interviewSlice = createSlice({
  name: 'interview',
  initialState,
  reducers: {
    setCurrentQuestion: (state, action) => {
      const { question, difficulty } = action.payload;
      state.currentQuestion = { ...question, difficulty };
      state.timer.totalTime = state.questionDifficulties[difficulty].time;
      state.timer.timeLeft = state.timer.totalTime;
      state.timer.isRunning = false;
      state.timer.isPaused = false;
    },
    
    startTimer: (state) => {
      state.timer.isRunning = true;
      state.timer.isPaused = false;
    },
    
    pauseTimer: (state) => {
      state.timer.isRunning = false;
      state.timer.isPaused = true;
    },
    
    resumeTimer: (state) => {
      state.timer.isRunning = true;
      state.timer.isPaused = false;
    },
    
    tickTimer: (state) => {
      if (state.timer.isRunning && state.timer.timeLeft > 0) {
        state.timer.timeLeft -= 1;
      }
    },
    
    resetTimer: (state) => {
      state.timer = {
        timeLeft: 0,
        isRunning: false,
        isPaused: false,
        totalTime: 0
      };
    },
    
    timeUp: (state) => {
      state.timer.isRunning = false;
      state.timer.timeLeft = 0;
    }
  }
});

export const {
  setCurrentQuestion,
  startTimer,
  pauseTimer,
  resumeTimer,
  tickTimer,
  resetTimer,
  timeUp
} = interviewSlice.actions;

export default interviewSlice.reducer;