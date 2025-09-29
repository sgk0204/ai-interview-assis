import React from 'react';
import { Card, Table, Tag, Button, Space, Typography, Avatar } from 'antd';
import { 
  EyeOutlined, 
  UserOutlined, 
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined 
} from '@ant-design/icons';
import dayjs from 'dayjs';

const { Text } = Typography;

const CandidatesList = ({ candidates, onSelectCandidate, selectedCandidate }) => {
  
  const getStatusTag = (status) => {
    const statusConfig = {
      'completed': { color: 'success', icon: <CheckCircleOutlined />, text: 'Completed' },
      'in_progress': { color: 'processing', icon: <ClockCircleOutlined />, text: 'In Progress' },
      'not_started': { color: 'default', icon: <ExclamationCircleOutlined />, text: 'Not Started' }
    };
    
    const config = statusConfig[status] || statusConfig['not_started'];
    
    return (
      <Tag color={config.color} icon={config.icon}>
        {config.text}
      </Tag>
    );
  };

  const getScoreColor = (score) => {
    if (score >= 70) return '#52c41a'; // Green for high scores
    if (score >= 50) return '#faad14'; // Orange for medium scores
    return '#ff4d4f'; // Red for low scores
  };

  const columns = [
    {
      title: 'Candidate',
      dataIndex: 'name',
      key: 'name',
      render: (name, record) => (
        <Space>
          <Avatar icon={<UserOutlined />} />
          <div>
            <Text strong>{name}</Text>
            <br />
            <Text type="secondary" style={{ fontSize: '12px' }}>
              {record.email}
            </Text>
          </div>
        </Space>
      ),
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => getStatusTag(status),
      filters: [
        { text: 'Completed', value: 'completed' },
        { text: 'In Progress', value: 'in_progress' },
        { text: 'Not Started', value: 'not_started' },
      ],
      onFilter: (value, record) => record.status === value,
    },
    {
      title: 'Score',
      dataIndex: 'score',
      key: 'score',
      render: (score) => (
        <Text strong style={{ color: getScoreColor(score) }}>
          {score || 0} / 90
        </Text>
      ),
      sorter: (a, b) => (a.score || 0) - (b.score || 0),
      defaultSortOrder: 'descend',
    },
    {
      title: 'Progress',
      key: 'progress',
      render: (_, record) => {
        const totalQuestions = 6;
        const answered = record.answers?.length || 0;
        return (
          <Text type="secondary">
            {answered} / {totalQuestions} questions
          </Text>
        );
      },
    },
    {
      title: 'Interview Date',
      dataIndex: 'startTime',
      key: 'startTime',
      render: (startTime) => (
        <Text type="secondary">
          {startTime ? dayjs(startTime).format('MMM DD, YYYY HH:mm') : 'Not started'}
        </Text>
      ),
      sorter: (a, b) => {
        const timeA = a.startTime ? new Date(a.startTime).getTime() : 0;
        const timeB = b.startTime ? new Date(b.startTime).getTime() : 0;
        return timeA - timeB;
      },
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Button
          type="link"
          icon={<EyeOutlined />}
          onClick={() => onSelectCandidate(record)}
          size="small"
        >
          View Details
        </Button>
      ),
    },
  ];

  return (
    <Card 
      title="Candidates List" 
      className="candidates-list-card"
      extra={
        <Text type="secondary">
          {candidates.length} candidate{candidates.length !== 1 ? 's' : ''}
        </Text>
      }
    >
      <Table
        columns={columns}
        dataSource={candidates}
        rowKey="id"
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) => 
            `${range}-${range} of ${total} candidates`,
        }}
        rowSelection={{
          type: 'radio',
          selectedRowKeys: selectedCandidate ? [selectedCandidate.id] : [],
          onSelect: (record) => onSelectCandidate(record),
        }}
        size="middle"
        scroll={{ x: 800 }}
      />
    </Card>
  );
};

export default CandidatesList;
