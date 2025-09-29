import dayjs from 'dayjs';
import { SCORE_THRESHOLDS } from './constants';

export const formatTime = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export const formatDuration = (seconds) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  if (hours > 0) {
    return `${hours}h ${minutes}m ${secs}s`;
  } else if (minutes > 0) {
    return `${minutes}m ${secs}s`;
  } else {
    return `${secs}s`;
  }
};

export const getScoreLevel = (score) => {
  if (score >= SCORE_THRESHOLDS.HIGH) return 'high';
  if (score >= SCORE_THRESHOLDS.MEDIUM) return 'medium';
  return 'low';
};

export const getScoreColor = (score) => {
  const level = getScoreLevel(score);
  const colors = {
    high: '#52c41a',
    medium: '#faad14',
    low: '#ff4d4f'
  };
  return colors[level];
};

export const calculateProgressPercentage = (current, total) => {
  return Math.round((current / total) * 100);
};

export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidPhone = (phone) => {
  const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
  return phoneRegex.test(phone);
};

export const generateCandidateId = () => {
  return `candidate_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const formatCandidateName = (name) => {
  return name
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

export const getTimeDifference = (startTime, endTime = new Date()) => {
  const start = dayjs(startTime);
  const end = dayjs(endTime);
  return end.diff(start, 'second');
};

export const sortCandidates = (candidates, sortBy = 'score', sortOrder = 'desc') => {
  return [...candidates].sort((a, b) => {
    let valueA, valueB;
    
    switch (sortBy) {
      case 'name':
        valueA = a.name.toLowerCase();
        valueB = b.name.toLowerCase();
        break;
      case 'score':
        valueA = a.score || 0;
        valueB = b.score || 0;
        break;
      case 'date':
        valueA = a.startTime ? new Date(a.startTime).getTime() : 0;
        valueB = b.startTime ? new Date(b.startTime).getTime() : 0;
        break;
      case 'status':
        valueA = a.status;
        valueB = b.status;
        break;
      default:
        valueA = a.score || 0;
        valueB = b.score || 0;
    }

    if (sortOrder === 'asc') {
      return valueA > valueB ? 1 : -1;
    } else {
      return valueA < valueB ? 1 : -1;
    }
  });
};

export const filterCandidates = (candidates, filters) => {
  return candidates.filter(candidate => {
    // Search filter
    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      const matchesSearch = 
        candidate.name.toLowerCase().includes(searchLower) ||
        candidate.email.toLowerCase().includes(searchLower) ||
        candidate.phone.includes(filters.searchTerm);
      
      if (!matchesSearch) return false;
    }

    // Status filter
    if (filters.status && filters.status !== 'all') {
      if (candidate.status !== filters.status) return false;
    }

    // Score range filter
    if (filters.minScore !== undefined && filters.maxScore !== undefined) {
      const score = candidate.score || 0;
      if (score < filters.minScore || score > filters.maxScore) return false;
    }

    // Date range filter
    if (filters.startDate && filters.endDate) {
      if (!candidate.startTime) return false;
      const candidateDate = dayjs(candidate.startTime);
      if (!candidateDate.isBetween(filters.startDate, filters.endDate, 'day', '[]')) {
        return false;
      }
    }

    return true;
  });
};

export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

export const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};
