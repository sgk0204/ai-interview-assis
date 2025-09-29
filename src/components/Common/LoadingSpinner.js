import React from 'react';
import { Spin, Typography } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';

const { Text } = Typography;

const LoadingSpinner = ({ 
  size = 'large', 
  message = 'Loading...', 
  className = '',
  centered = true 
}) => {
  const antIcon = <LoadingOutlined style={{ fontSize: 24 }} spin />;

  const spinnerContent = (
    <div className={`loading-spinner ${className}`}>
      <Spin indicator={antIcon} size={size} />
      {message && (
        <Text type="secondary" style={{ marginTop: 16, display: 'block' }}>
          {message}
        </Text>
      )}
    </div>
  );

  if (centered) {
    return (
      <div className="loading-container">
        {spinnerContent}
      </div>
    );
  }

  return spinnerContent;
};

export default LoadingSpinner;
