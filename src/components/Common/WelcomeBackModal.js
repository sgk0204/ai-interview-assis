// src/components/Common/WelcomeBackModal.js

import React from 'react';
import { Modal, Button, Typography, Space } from 'antd';
import { ClockCircleOutlined, UserOutlined } from '@ant-design/icons';
import { useSelector, useDispatch } from 'react-redux';
import { hideWelcomeBackModal } from '../../redux/slices/uiSlice';
import { resumeInterview, resetCurrentCandidate } from '../../redux/slices/candidatesSlice';

const { Title, Text } = Typography;

const WelcomeBackModal = () => {
  const dispatch = useDispatch();
  const showWelcomeBack = useSelector(state => state.ui.showWelcomeBack);
  const currentCandidate = useSelector(state => state.candidates.currentCandidate);

  const handleResume = () => {
    dispatch(resumeInterview());
    dispatch(hideWelcomeBackModal());
  };

  const handleStartNew = () => {
    dispatch(resetCurrentCandidate());
    dispatch(hideWelcomeBackModal());
  };

  if (!showWelcomeBack) return null;

  return (
    <Modal
      title={
        <div style={{ textAlign: 'center' }}>
          <ClockCircleOutlined style={{ fontSize: '24px', color: '#1890ff', marginRight: 8 }} />
          <Title level={3} style={{ margin: 0, display: 'inline' }}>
            Welcome Back!
          </Title>
        </div>
      }
      open={showWelcomeBack}
      footer={null}
      closable={false}
      centered
      width={500}
    >
      <div style={{ textAlign: 'center', padding: '20px 0' }}>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <UserOutlined style={{ fontSize: '48px', color: '#52c41a' }} />
          <div>
            <Text strong style={{ fontSize: '16px' }}>
              You have an incomplete interview session for:
            </Text>
            <br />
            <Title level={4} style={{ margin: '8px 0', color: '#1890ff' }}>
              {currentCandidate?.name || 'Unknown Candidate'}
            </Title>
            <Text type="secondary">
              Question {currentCandidate?.currentQuestionIndex + 1} of 6
            </Text>
          </div>
          <Space size="middle" style={{ marginTop: 24 }}>
            <Button type="primary" size="large" onClick={handleResume} style={{ minWidth: 120 }}>
              Resume Interview
            </Button>
            <Button size="large" onClick={handleStartNew} style={{ minWidth: 120 }}>
              Start New Interview
            </Button>
          </Space>
        </Space>
      </div>
    </Modal>
  );
};

export default WelcomeBackModal;
