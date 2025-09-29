import React from 'react';
import { Card, Progress, Typography, Space, Tag } from 'antd';
import { ClockCircleOutlined, QuestionCircleOutlined } from '@ant-design/icons';
import { useSelector } from 'react-redux';

const { Text, Title } = Typography;

const ProgressIndicator = () => {
  const { currentCandidate } = useSelector(state => state.candidates);
  const { timer, currentQuestion } = useSelector(state => state.interview);

  const totalQuestions = 6;
  const currentIndex = currentCandidate?.currentQuestionIndex || 0;
  const progressPercent = Math.round((currentIndex / totalQuestions) * 100);
  
  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'easy': return 'green';
      case 'medium': return 'orange';
      case 'hard': return 'red';
      default: return 'blue';
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="progress-indicator">
      <Card size="small" className="progress-card">
        <Space direction="vertical" style={{ width: '100%' }}>
          <div className="progress-header">
            <Title level={5}>
              <QuestionCircleOutlined /> Interview Progress
            </Title>
          </div>
          
          <div className="question-progress">
            <Text type="secondary">Questions Completed</Text>
            <Progress
              percent={progressPercent}
              status={currentIndex === totalQuestions ? 'success' : 'active'}
              format={() => `${currentIndex}/${totalQuestions}`}
            />
          </div>
          
          {currentQuestion && (
            <div className="current-question-info">
              <Space align="start">
                <Tag color={getDifficultyColor(currentQuestion.difficulty)}>
                  {currentQuestion.difficulty?.toUpperCase()}
                </Tag>
                <Text strong>Question {currentIndex + 1}</Text>
              </Space>
            </div>
          )}
          
          {timer.isRunning && (
            <div className="timer-info">
              <Space>
                <ClockCircleOutlined />
                <Text strong style={{ color: timer.timeLeft <= 10 ? '#ff4d4f' : '#1890ff' }}>
                  {formatTime(timer.timeLeft)}
                </Text>
                <Text type="secondary">remaining</Text>
              </Space>
              
              <Progress
                percent={(timer.timeLeft / timer.totalTime) * 100}
                showInfo={false}
                strokeColor={timer.timeLeft <= 10 ? '#ff4d4f' : '#1890ff'}
                size="small"
                style={{ marginTop: 8 }}
              />
            </div>
          )}
          
          <div className="interview-stats">
            <Space split="|">
              <Text type="secondary">
                Started: {currentCandidate?.startTime ? 
                  new Date(currentCandidate.startTime).toLocaleTimeString() : 
                  'Not started'
                }
              </Text>
              <Text type="secondary">
                Status: {currentCandidate?.status?.replace('_', ' ') || 'Not started'}
              </Text>
            </Space>
          </div>
        </Space>
      </Card>
    </div>
  );
};

export default ProgressIndicator;