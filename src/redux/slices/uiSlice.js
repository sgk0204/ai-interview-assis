import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  activeTab: 'interviewee',
  isLoading: false,
  errors: [],
  showWelcomeBack: false,
  notifications: [],
  searchTerm: '',
  sortBy: 'score',
  sortOrder: 'desc'
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
    },
    
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    
    addError: (state, action) => {
      state.errors.push({
        id: Date.now(),
        message: action.payload,
        timestamp: new Date().toISOString()
      });
    },
    
    removeError: (state, action) => {
      state.errors = state.errors.filter(error => error.id !== action.payload);
    },
    
    clearErrors: (state) => {
      state.errors = [];
    },
    
    showWelcomeBackModal: (state) => {
      state.showWelcomeBack = true;
    },
    
    hideWelcomeBackModal: (state) => {
      state.showWelcomeBack = false;
    },
    
    addNotification: (state, action) => {
      state.notifications.push({
        id: Date.now(),
        ...action.payload,
        timestamp: new Date().toISOString()
      });
    },
    
    removeNotification: (state, action) => {
      state.notifications = state.notifications.filter(
        notification => notification.id !== action.payload
      );
    },
    
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    
    setSortOrder: (state, action) => {
      state.sortOrder = action.payload;
    }
  }
});

export const {
  setActiveTab,
  setLoading,
  addError,
  removeError,
  clearErrors,
  showWelcomeBackModal,
  hideWelcomeBackModal,
  addNotification,
  removeNotification,
  setSearchTerm,
  setSortBy,
  setSortOrder
} = uiSlice.actions;

export default uiSlice.reducer;