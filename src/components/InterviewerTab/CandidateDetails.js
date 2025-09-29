import React, { useState } from 'react';
import {
  Card,
  Descriptions,
  Typography,
  Space,
  Tag,
  Button,
  Timeline,
  Collapse,
  Modal
} from 'antd';
import {
  DownloadOutlined,
  FilePdfOutlined,
  CloseOutlined
} from '@ant-design/icons';
import dayjs from 'dayjs';
import jsPDF from 'jspdf';

const { Title, Text, Paragraph } = Typography;
const { Panel } = Collapse;

const CandidateDetails = ({ candidate, onClose }) => {
  const [modalVisible, setModalVisible] = useState(false);

  const downloadResumePDF = () => {
    const doc = new jsPDF();
    const lines = doc.splitTextToSize(candidate.resumeText || 'No resume text available', 180);
    doc.text(lines, 10, 10);
    doc.save(`${candidate.name || 'candidate'}_resume.pdf`);
  };

  return (
    <>
      <Card
        title="Candidate Details"
        extra={
          <Space>
            <Button
              icon={<DownloadOutlined />}
              onClick={downloadResumePDF}
            >
              Download Resume
            </Button>
            <Button
              icon={<CloseOutlined />}
              onClick={onClose}
            />
          </Space>
        }
      >
        <Descriptions bordered size="small" column={1}>
          <Descriptions.Item label="Name">
            {candidate.name}
          </Descriptions.Item>
          <Descriptions.Item label="Email">
            {candidate.email}
          </Descriptions.Item>
          <Descriptions.Item label="Phone">
            {candidate.phone}
          </Descriptions.Item>
          <Descriptions.Item label="Status">
            <Tag
              color={
                candidate.status === 'completed'
                  ? 'success'
                  : candidate.status === 'in_progress'
                  ? 'processing'
                  : 'default'
              }
            >
              {candidate.status.replace('_', ' ').toUpperCase()}
            </Tag>
          </Descriptions.Item>
          <Descriptions.Item label="Interview Date">
            {candidate.startTime
              ? dayjs(candidate.startTime).format('MMM DD, YYYY HH:mm')
              : 'Not started'}
          </Descriptions.Item>
          <Descriptions.Item label="Resume">
            <Button
              icon={<FilePdfOutlined />}
              onClick={() => setModalVisible(true)}
            >
              View Text
            </Button>
          </Descriptions.Item>
        </Descriptions>

        <Collapse defaultActiveKey={candidate.status === 'completed' ? ['1'] : []}>
          <Panel header="Interview Q&A" key="1">
            <Timeline>
              {candidate.questions.map((q, i) => {
                const a = candidate.answers[i] || {};
                return (
                  <Timeline.Item
                    key={i}
                    color={a.answer ? 'green' : 'gray'}
                  >
                    <Title level={5}>{q.question}</Title>
                    {a.answer ? (
                      <>
                        <Paragraph>{a.answer}</Paragraph>
                        <Text type="secondary">
                          Score: {a.score}/{q.maxScore} | Time: {a.timeSpent}s
                        </Text>
                      </>
                    ) : (
                      <Text type="secondary">No answer provided</Text>
                    )}
                  </Timeline.Item>
                );
              })}
            </Timeline>
          </Panel>
        </Collapse>
      </Card>

      <Modal
        title="Resume Text"
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setModalVisible(false)}>
            Close
          </Button>
        ]}
        width={600}
      >
        <Paragraph style={{ whiteSpace: 'pre-wrap' }}>
          {candidate.resumeText}
        </Paragraph>
      </Modal>
    </>
  );
};

export default CandidateDetails;
