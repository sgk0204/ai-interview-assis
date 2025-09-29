import React, { useEffect, useRef } from 'react';
import { Typography, Progress, Space } from 'antd';
import { ClockCircleOutlined } from '@ant-design/icons';
import { useSelector, useDispatch } from 'react-redux';
import { tickTimer } from '../../redux/slices/interviewSlice';

const { Text } = Typography;

const TimerComponent = () => {
  const dispatch = useDispatch();
  const { timer } = useSelector(state => state.interview);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (timer.isRunning && timer.timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        dispatch(tickTimer());
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [timer.isRunning, dispatch]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimerColor = () => {
    if (timer.timeLeft <= 10) return '#ff4d4f';
    if (timer.timeLeft <= 30) return '#faad14';
    return '#1890ff';
  };

  const getProgressPercent = () => {
    if (timer.totalTime === 0) return 0;
    return (timer.timeLeft / timer.totalTime) * 100;
  };

  if (!timer.totalTime) return null;

  return (
    <div className="timer-component">
      <Space align="center">
        <ClockCircleOutlined style={{ color: getTimerColor() }} />
        <div className="timer-display">
          <Text 
            strong 
            style={{ 
              color: getTimerColor(),
              fontSize: '16px'
            }}
          >
            {formatTime(timer.timeLeft)}
          </Text>
          <Progress
            percent={getProgressPercent()}
            showInfo={false}
            strokeColor={getTimerColor()}
            size="small"
            style={{ width: 100, margin: '4px 0 0 0' }}
          />
        </div>
        {timer.isPaused && (
          <Text type="secondary" style={{ fontSize: '12px' }}>
            (Paused)
          </Text>
        )}
      </Space>
    </div>
  );
};

export default TimerComponent;