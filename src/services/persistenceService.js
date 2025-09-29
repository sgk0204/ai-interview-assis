class PersistenceService {
  constructor() {
    this.storageKey = 'ai-interview-assistant';
  }

  saveInterviewState(state) {
    try {
      const serializedState = JSON.stringify(state);
      localStorage.setItem(this.storageKey, serializedState);
      return true;
    } catch (error) {
      console.error('Failed to save state:', error);
      return false;
    }
  }

  loadInterviewState() {
    try {
      const serializedState = localStorage.getItem(this.storageKey);
      if (serializedState === null) {
        return null;
      }
      return JSON.parse(serializedState);
    } catch (error) {
      console.error('Failed to load state:', error);
      return null;
    }
  }

  clearInterviewState() {
    try {
      localStorage.removeItem(this.storageKey);
      return true;
    } catch (error) {
      console.error('Failed to clear state:', error);
      return false;
    }
  }

  hasIncompleteInterview() {
    const state = this.loadInterviewState();
    return state?.candidates?.currentCandidate?.status === 'in_progress';
  }

  exportCandidateData(candidate) {
    const dataStr = JSON.stringify(candidate, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `candidate_${candidate.name}_${new Date().toISOString().split('T')}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  }

  generateReport(candidates) {
    const report = {
      generatedAt: new Date().toISOString(),
      totalCandidates: candidates.length,
      averageScore: candidates.reduce((sum, c) => sum + c.score, 0) / candidates.length,
      topPerformers: candidates
        .sort((a, b) => b.score - a.score)
        .slice(0, 5)
        .map(c => ({ name: c.name, score: c.score })),
      candidates: candidates.map(c => ({
        name: c.name,
        email: c.email,
        score: c.score,
        status: c.status,
        completedAt: c.completedAt || null
      }))
    };
    
    return report;
  }
}

export const persistenceService = new PersistenceService();
