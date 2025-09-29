import React from 'react';
import { Layout, Tabs } from 'antd';
import { UserOutlined, DashboardOutlined } from '@ant-design/icons';
import { useSelector, useDispatch } from 'react-redux';
import { setActiveTab } from '../../redux/slices/uiSlice';

import IntervieweeTab from '../IntervieweeTab/IntervieweeTab';
import InterviewerTab from '../InterviewerTab/InterviewerTab';
import NotificationSystem from '../Common/NotificationSystem';

const { Header, Content } = Layout;

const MainLayout = () => {
  const dispatch = useDispatch();
  const { activeTab } = useSelector(state => state.ui);
  const { isInterviewActive } = useSelector(state => state.candidates);

  const handleTabChange = (key) => {
    // Prevent tab switching during active interview
    if (isInterviewActive && key === 'interviewer') {
      return;
    }
    dispatch(setActiveTab(key));
  };

  const items = [
    {
      key: 'interviewee',
      label: (
        <span>
          <UserOutlined />
          Interviewee
        </span>
      ),
      children: <IntervieweeTab />
    },
    {
      key: 'interviewer',
      label: (
        <span>
          <DashboardOutlined />
          Interviewer Dashboard
        </span>
      ),
      children: <InterviewerTab />,
      disabled: isInterviewActive
    }
  ];

  return (
    <Layout className="main-layout">
      <Header className="app-header">
        <div className="header-content">
          <h1 className="app-title">AI Interview Assistant</h1>
          <div className="header-info">
            <span className="company-name">Swipe</span>
          </div>
        </div>
      </Header>
      
      <Content className="app-content">
        <div className="content-container">
          <Tabs
            activeKey={activeTab}
            onChange={handleTabChange}
            size="large"
            className="main-tabs"
            items={items}
          />
        </div>
      </Content>
      
      <NotificationSystem />
    </Layout>
  );
};

export default MainLayout;