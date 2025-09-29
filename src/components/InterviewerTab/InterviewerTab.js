// src/components/InterviewerTab/InterviewerTab.js

import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Statistic, Empty } from 'antd';
import {
  UserOutlined,
  TrophyOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined
} from '@ant-design/icons';
import { useSelector } from 'react-redux';

import CandidatesList from './CandidatesList';
import CandidateDetails from './CandidateDetails';

const InterviewerTab = () => {
  const allCandidates = useSelector(state => state.candidates.allCandidates);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [displayCandidates, setDisplayCandidates] = useState([]);

  // Sync displayCandidates with allCandidates
  useEffect(() => {
    setDisplayCandidates(allCandidates);
  }, [allCandidates]);

  const stats = {
    total: allCandidates.length,
    completed: allCandidates.filter(c => c.status === 'completed').length,
    inProgress: allCandidates.filter(c => c.status === 'in_progress').length,
    averageScore:
      allCandidates.length > 0
        ? Math.round(allCandidates.reduce((s, c) => s + (c.score || 0), 0) / allCandidates.length)
        : 0
  };

  if (allCandidates.length === 0) {
    return (
      <div className="interviewer-tab">
        <Card>
          <Empty
            description="No candidates have taken the interview yet"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          />
        </Card>
      </div>
    );
  }

  return (
    <div className="interviewer-tab">
      <Row gutter={[24, 24]}>
        {/* Statistics */}
        <Col span={24}>
          <Row gutter={16}>
            <Col xs={12} sm={6}>
              <Card>
                <Statistic
                  title="Total Candidates"
                  value={stats.total}
                  prefix={<UserOutlined />}
                />
              </Card>
            </Col>
            <Col xs={12} sm={6}>
              <Card>
                <Statistic
                  title="Completed"
                  value={stats.completed}
                  prefix={<CheckCircleOutlined />}
                  valueStyle={{ color: '#52c41a' }}
                />
              </Card>
            </Col>
            <Col xs={12} sm={6}>
              <Card>
                <Statistic
                  title="In Progress"
                  value={stats.inProgress}
                  prefix={<ClockCircleOutlined />}
                  valueStyle={{ color: '#faad14' }}
                />
              </Card>
            </Col>
            <Col xs={12} sm={6}>
              <Card>
                <Statistic
                  title="Average Score"
                  value={stats.averageScore}
                  prefix={<TrophyOutlined />}
                  valueStyle={{ color: '#1890ff' }}
                  suffix="/ 90"
                />
              </Card>
            </Col>
          </Row>
        </Col>

        {/* Candidates List */}
        <Col xs={24} lg={selectedCandidate ? 12 : 24}>
          <CandidatesList
            candidates={displayCandidates}
            onSelectCandidate={setSelectedCandidate}
            selectedCandidate={selectedCandidate}
          />
        </Col>

        {/* Candidate Details */}
        {selectedCandidate && (
          <Col xs={24} lg={12}>
            <CandidateDetails
              candidate={selectedCandidate}
              onClose={() => setSelectedCandidate(null)}
            />
          </Col>
        )}
      </Row>
    </div>
  );
};

export default InterviewerTab;
