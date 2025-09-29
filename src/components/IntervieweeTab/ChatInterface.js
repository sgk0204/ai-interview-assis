import React, { useEffect, useRef, useState } from 'react';
import { Card, Button, Input, Space, Typography, Avatar, Divider } from 'antd';
import { RobotOutlined, UserOutlined, SendOutlined, PlayCircleOutlined, PauseCircleOutlined } from '@ant-design/icons';
import { useSelector, useDispatch } from 'react-redux';

import { 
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
  timeUp 
} from '../../redux/slices/interviewSlice';
import { addNotification } from '../../redux/slices/uiSlice';
import TimerComponent from './TimerComponent';
import { aiService } from '../../services/aiService';

const { TextArea } = Input;
const { Text, Title } = Typography;

const ChatInterface = () => {
  const dispatch = useDispatch();
  const { currentCandidate, isInterviewActive } = useSelector(state => state.candidates);
  const { currentQuestion, timer } = useSelector(state => state.interview);
  
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory]);

  useEffect(() => {
    // Auto-submit when timer reaches 0
    if (timer.timeLeft === 0 && timer.isRunning) {
      handleAutoSubmit();
    }
  }, [timer.timeLeft, timer.isRunning]);

  useEffect(() => {
    // Initialize first question if interview not started
    if (currentCandidate?.status === 'not_started' && currentCandidate?.questions?.length > 0) {
      const firstQuestion = currentCandidate.questions;
      const difficulty = firstQuestion.difficulty || 'easy';
      
      dispatch(setCurrentQuestion({ question: firstQuestion, difficulty }));
      setChatHistory([{
        id: 1,
        type: 'bot',
        message: 'Welcome to your interview! Click "Start Interview" when you\'re ready to begin.',
        timestamp: new Date().toISOString()
      }]);
    }
  }, [currentCandidate, dispatch]);

  const handleStartInterview = () => {
    dispatch(startInterview());
    dispatch(startTimer());
    
    const welcomeMsg = {
      id: Date.now(),
      type: 'bot',
      message: `Let's begin! Here's your first question:\n\n${currentQuestion.question}`,
      timestamp: new Date().toISOString()
    };
    
    setChatHistory(prev => [...prev, welcomeMsg]);
  };

  const handlePauseResume = () => {
    if (timer.isRunning) {
      dispatch(pauseInterview());
      dispatch(pauseTimer());
    } else {
      dispatch(resumeInterview());
      dispatch(resumeTimer());
    }
  };

  const handleSubmitAnswer = async () => {
    if (!currentAnswer.trim()) return;
    
    setIsSubmitting(true);
    
    try {
      // Add user message to chat
      const userMessage = {
        id: Date.now(),
        type: 'user',
        message: currentAnswer,
        timestamp: new Date().toISOString()
      };
      setChatHistory(prev => [...prev, userMessage]);
      
      // Calculate time spent
      const timeSpent = timer.totalTime - timer.timeLeft;
      
      // Submit answer to Redux
      dispatch(submitAnswer({
        answer: currentAnswer,
        timeSpent
      }));
      
      // Move to next question or complete interview
      const nextIndex = currentCandidate.currentQuestionIndex + 1;
      
      if (nextIndex < currentCandidate.questions.length) {
        // Next question
        const nextQuestion = currentCandidate.questions[nextIndex];
        dispatch(setCurrentQuestion({ 
          question: nextQuestion, 
          difficulty: nextQuestion.difficulty 
        }));
        dispatch(startTimer());
        
        const botMessage = {
          id: Date.now() + 1,
          type: 'bot',
          message: `Great! Here's question ${nextIndex + 1}:\n\n${nextQuestion.question}`,
          timestamp: new Date().toISOString()
        };
        setChatHistory(prev => [...prev, botMessage]);
        
      } else {
        // Interview complete
        await handleCompleteInterview();
      }
      
      setCurrentAnswer('');
      
    } catch (error) {
      dispatch(addNotification({
        type: 'error',
        title: 'Submission Error',
        message: 'Failed to submit answer. Please try again.'
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAutoSubmit = async () => {
    dispatch(timeUp());
    
    const autoAnswer = currentAnswer.trim() || '[No answer provided - time expired]';
    
    const userMessage = {
      id: Date.now(),
      type: 'user',
      message: autoAnswer,
      timestamp: new Date().toISOString(),
      isAutoSubmit: true
    };
    setChatHistory(prev => [...prev, userMessage]);
    
    const timeSpent = timer.totalTime;
    dispatch(submitAnswer({
      answer: autoAnswer,
      timeSpent
    }));
    
    // Continue with next question or complete
    const nextIndex = currentCandidate.currentQuestionIndex + 1;
    
    if (nextIndex < currentCandidate.questions.length) {
      const nextQuestion = currentCandidate.questions[nextIndex];
      dispatch(setCurrentQuestion({ 
        question: nextQuestion, 
        difficulty: nextQuestion.difficulty 
      }));
      dispatch(startTimer());
      
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        message: `Time's up! Moving to question ${nextIndex + 1}:\n\n${nextQuestion.question}`,
        timestamp: new Date().toISOString()
      };
      setChatHistory(prev => [...prev, botMessage]);
      
    } else {
      await handleCompleteInterview();
    }
    
    setCurrentAnswer('');
  };

  const handleCompleteInterview = async () => {
    try {
      // Calculate final score
      const totalScore = currentCandidate.answers.reduce((sum, answer) => {
        return sum + (answer.score || 0);
      }, 0);
      
      // Generate summary
      const summary = await aiService.generateFinalSummary(
        { ...currentCandidate, score: totalScore },
        currentCandidate.answers
      );
      
      dispatch(completeInterview({
        finalScore: totalScore,
        summary
      }));
      
      const completionMessage = {
        id: Date.now(),
        type: 'bot',
        message: `🎉 Interview completed! Thank you for your time.\n\nFinal Score: ${totalScore}\n\n${summary}`,
        timestamp: new Date().toISOString()
      };
      setChatHistory(prev => [...prev, completionMessage]);
      
    } catch (error) {
      dispatch(addNotification({
        type: 'error',
        title: 'Completion Error',
        message: 'Failed to complete interview. Please refresh and try again.'
      }));
    }
  };

  const renderMessage = (msg) => (
    <div key={msg.id} className={`chat-message ${msg.type}`}>
      <div className="message-avatar">
        <Avatar 
          icon={msg.type === 'bot' ? <RobotOutlined /> : <UserOutlined />}
          style={{
            backgroundColor: msg.type === 'bot' ? '#1890ff' : '#52c41a'
          }}
        />
      </div>
      <div className="message-content">
        <div className="message-bubble">
          <Text style={{ whiteSpace: 'pre-line' }}>
            {msg.message}
          </Text>
          {msg.isAutoSubmit && (
            <Text type="secondary" style={{ fontSize: '12px', display: 'block', marginTop: 4 }}>
              (Auto-submitted due to timeout)
            </Text>
          )}
        </div>
        <Text type="secondary" className="message-time">
          {new Date(msg.timestamp).toLocaleTimeString()}
        </Text>
      </div>
    </div>
  );

  return (
    <div className="chat-interface">
      <Card className="chat-card">
        <div className="chat-header">
          <Space align="center" className="header-content">
            <Title level={4}>Interview Chat</Title>
            <TimerComponent />
            {isInterviewActive && (
              <Button
                type={timer.isRunning ? 'default' : 'primary'}
                icon={timer.isRunning ? <PauseCircleOutlined /> : <PlayCircleOutlined />}
                onClick={handlePauseResume}
              >
                {timer.isRunning ? 'Pause' : 'Resume'}
              </Button>
            )}
          </Space>
        </div>
        
        <Divider style={{ margin: '12px 0' }} />
        
        <div className="chat-messages">
          {chatHistory.map(renderMessage)}
          <div ref={messagesEndRef} />
        </div>
        
        <div className="chat-input">
          {!isInterviewActive && currentCandidate?.status === 'not_started' ? (
            <div className="start-interview">
              <Button
                type="primary"
                size="large"
                icon={<PlayCircleOutlined />}
                onClick={handleStartInterview}
                disabled={!currentQuestion}
              >
                Start Interview
              </Button>
            </div>
          ) : currentCandidate?.status === 'in_progress' ? (
            <Space.Compact style={{ width: '100%' }}>
              <TextArea
                value={currentAnswer}
                onChange={(e) => setCurrentAnswer(e.target.value)}
                placeholder="Type your answer here..."
                autoSize={{ minRows: 2, maxRows: 6 }}
                disabled={!timer.isRunning || isSubmitting}
                onPressEnter={(e) => {
                  if (e.shiftKey) return; // Allow new line with Shift+Enter
                  e.preventDefault();
                  handleSubmitAnswer();
                }}
              />
              <Button
                type="primary"
                icon={<SendOutlined />}
                onClick={handleSubmitAnswer}
                disabled={!currentAnswer.trim() || !timer.isRunning || isSubmitting}
                loading={isSubmitting}
              >
                Submit
              </Button>
            </Space.Compact>
          ) : null}
        </div>
      </Card>
    </div>
  );
};

export default ChatInterface;
