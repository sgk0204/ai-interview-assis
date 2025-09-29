import React, { useState, useEffect } from 'react';
import { Card, Form, Input, Button, Typography, Space, Alert } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';
import { useSelector, useDispatch } from 'react-redux';
import { updateCandidateInfo, generateQuestions } from '../../redux/slices/candidatesSlice';
import { addNotification } from '../../redux/slices/uiSlice';

const { Title, Text } = Typography;

const CandidateInfoForm = () => {
  const dispatch = useDispatch();
  const { currentCandidate, loading } = useSelector(state => state.candidates);
  const [form] = Form.useForm();
  const [missingFields, setMissingFields] = useState([]);

  useEffect(() => {
    // Set initial form values and identify missing fields
    const missing = [];
    const formValues = {};
    
    if (!currentCandidate.name) {
      missing.push('Name');
    } else {
      formValues.name = currentCandidate.name;
    }
    
    if (!currentCandidate.email) {
      missing.push('Email');
    } else {
      formValues.email = currentCandidate.email;
    }
    
    if (!currentCandidate.phone) {
      missing.push('Phone Number');
    } else {
      formValues.phone = currentCandidate.phone;
    }
    
    setMissingFields(missing);
    form.setFieldsValue(formValues);
  }, [currentCandidate, form]);

  const handleSubmit = async (values) => {
    try {
      // Update candidate information
      dispatch(updateCandidateInfo(values));
      
      // Generate interview questions
      await dispatch(generateQuestions({
        ...currentCandidate,
        ...values
      })).unwrap();
      
      dispatch(addNotification({
        type: 'success',
        title: 'Profile Complete',
        message: 'Your information has been saved. Ready to start the interview!'
      }));
      
    } catch (error) {
      dispatch(addNotification({
        type: 'error',
        title: 'Error',
        message: 'Failed to generate questions. Please try again.'
      }));
    }
  };

  return (
    <Card className="candidate-info-card">
      <div className="form-header">
        <Title level={3}>
          <UserOutlined /> Complete Your Profile
        </Title>
        <Text type="secondary">
          Please provide any missing information to continue
        </Text>
      </div>
      
      {missingFields.length > 0 && (
        <Alert
          message="Missing Information"
          description={`The following fields are required: ${missingFields.join(', ')}`}
          type="warning"
          showIcon
          className="missing-fields-alert"
        />
      )}
      
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        className="candidate-form"
      >
        <Form.Item
          label="Full Name"
          name="name"
          rules={[
            { required: true, message: 'Please enter your full name' },
            { min: 2, message: 'Name must be at least 2 characters' }
          ]}
        >
          <Input
            prefix={<UserOutlined />}
            placeholder="Enter your full name"
            size="large"
          />
        </Form.Item>
        
        <Form.Item
          label="Email Address"
          name="email"
          rules={[
            { required: true, message: 'Please enter your email address' },
            { type: 'email', message: 'Please enter a valid email address' }
          ]}
        >
          <Input
            prefix={<MailOutlined />}
            placeholder="Enter your email address"
            size="large"
          />
        </Form.Item>
        
        <Form.Item
          label="Phone Number"
          name="phone"
          rules={[
            { required: true, message: 'Please enter your phone number' },
            { min: 10, message: 'Please enter a valid phone number' }
          ]}
        >
          <Input
            prefix={<PhoneOutlined />}
            placeholder="Enter your phone number"
            size="large"
          />
        </Form.Item>
        
        <Form.Item className="form-actions">
          <Space>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              loading={loading}
              className="continue-button"
            >
              Continue to Interview
            </Button>
          </Space>
        </Form.Item>
      </Form>
      
      <div className="resume-preview">
        <Title level={5}>Resume Preview:</Title>
        <div className="resume-text">
          <Text type="secondary">
            {currentCandidate.resumeText?.substring(0, 200)}...
          </Text>
        </div>
      </div>
    </Card>
  );
};

export default CandidateInfoForm;
