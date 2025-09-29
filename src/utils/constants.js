export const QUESTION_DIFFICULTIES = {
  EASY: 'easy',
  MEDIUM: 'medium',
  HARD: 'hard'
};

export const QUESTION_TIME_LIMITS = {
  [QUESTION_DIFFICULTIES.EASY]: 20,    // 20 seconds
  [QUESTION_DIFFICULTIES.MEDIUM]: 60,  // 60 seconds
  [QUESTION_DIFFICULTIES.HARD]: 120    // 120 seconds
};

export const INTERVIEW_STATUS = {
  NOT_STARTED: 'not_started',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed'
};

export const FILE_TYPES = {
  PDF: 'application/pdf',
  DOCX: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
};

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info'
};

export const SCORE_THRESHOLDS = {
  HIGH: 70,
  MEDIUM: 50,
  LOW: 0
};

export const UI_MESSAGES = {
  RESUME_UPLOAD_SUCCESS: 'Resume uploaded successfully!',
  RESUME_UPLOAD_ERROR: 'Failed to upload resume. Please try again.',
  INTERVIEW_STARTED: 'Interview has started. Good luck!',
  INTERVIEW_PAUSED: 'Interview paused. Click resume to continue.',
  INTERVIEW_COMPLETED: 'Interview completed successfully!',
  TIME_WARNING: 'Only 10 seconds remaining!',
  TIME_UP: 'Time\'s up! Moving to the next question.',
  PROFILE_INCOMPLETE: 'Please complete your profile information.',
  QUESTIONS_GENERATION_ERROR: 'Failed to generate questions. Please try again.'
};

export const LOCAL_STORAGE_KEYS = {
  INTERVIEW_STATE: 'ai-interview-assistant',
  USER_PREFERENCES: 'user-preferences'
};
