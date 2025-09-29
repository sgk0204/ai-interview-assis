// src/components/IntervieweeTab/IntervieweeTab.js

import React, { useEffect } from 'react';
import { Card, Steps, Row, Col, Button } from 'antd';
import { useSelector, useDispatch } from 'react-redux';
import { showWelcomeBackModal } from '../../redux/slices/uiSlice';
import {
  resetCurrentCandidate,
  createCandidate,
  startInterview,
  submitAnswer,
  completeInterview,
  pauseInterview,
  resumeInterview
} from '../../redux/slices/candidatesSlice';
import {
  setCurrentQuestion,
  startTimer,
  pauseTimer,
  resumeTimer,
  tickTimer,
  timeUp
} from '../../redux/slices/interviewSlice';

import ResumeUpload from './ResumeUpload';
import CandidateInfoForm from './CandidateInfoForm';
import ChatInterface from './ChatInterface';
import ProgressIndicator from './ProgressIndicator';

const { Step } = Steps;

const IntervieweeTab = () => {
  const dispatch = useDispatch();
  const { currentCandidate, isInterviewActive } = useSelector(state => state.candidates);
  const { timer } = useSelector(state => state.interview);

  useEffect(() => {
    if (currentCandidate?.status === 'in_progress' && !isInterviewActive) {
      dispatch(showWelcomeBackModal());
    }
  }, [currentCandidate, isInterviewActive, dispatch]);

  const getCurrentStep = () => {
    if (!currentCandidate?.id) return 0;
    if (!currentCandidate.name || !currentCandidate.email || !currentCandidate.phone) return 1;
    if (currentCandidate.status === 'not_started') return 2;
    if (currentCandidate.status === 'in_progress') return 3;
    return 4;
  };

  const renderCompletion = () => (
    <Card className="completion-card" style={{ textAlign: 'center' }}>
      <div className="completion-content">
        <h2>Interview Completed!</h2>
        <p>Thank you for your time. Your responses have been recorded.</p>
        <p>
          Final Score: <strong>{currentCandidate?.score || 0}</strong>
        </p>
        <Button type="primary" onClick={() => dispatch(resetCurrentCandidate())}>
          Start New Candidate
        </Button>
      </div>
    </Card>
  );

  const renderCurrentStep = () => {
    const step = getCurrentStep();
    switch (step) {
      case 0:
        return <ResumeUpload />;
      case 1:
        return <CandidateInfoForm />;
      case 2:
      case 3:
        return <ChatInterface />;
      case 4:
        return renderCompletion();
      default:
        return <ResumeUpload />;
    }
  };

  return (
    <div className="interviewee-tab">
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={6}>
          <Card title="Interview Progress" className="progress-card">
            <Steps direction="vertical" current={getCurrentStep()} size="small">
              <Step title="Upload Resume" description="PDF or DOCX file" />
              <Step title="Complete Profile" description="Name, Email, Phone" />
              <Step title="Start Interview" description="6 questions total" />
              <Step title="In Progress" description={`${timer.timeLeft}s remaining`} />
              <Step title="Completed" description="Results ready" />
            </Steps>
            {getCurrentStep() >= 2 && <ProgressIndicator />}
          </Card>
        </Col>
        <Col xs={24} lg={18}>
          <div className="main-content">{renderCurrentStep()}</div>
        </Col>
      </Row>
    </div>
  );
};

export default IntervieweeTab;
