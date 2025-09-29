import React, { useState } from 'react';
import { Upload, Card, Button, Alert, Typography } from 'antd';
import { InboxOutlined, FileTextOutlined } from '@ant-design/icons';
import { useDispatch } from 'react-redux';
import { createCandidate } from '../../redux/slices/candidatesSlice';
import { addError, addNotification } from '../../redux/slices/uiSlice';
import { fileService } from '../../services/fileService';

const { Dragger } = Upload;
const { Title, Text } = Typography;

const ResumeUpload = () => {
  const dispatch = useDispatch();
  const [uploading, setUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);

  const handleFileUpload = async (file) => {
    setUploading(true);
    
    try {
      // Validate file
      fileService.validateFile(file);
      
      // Extract text from file
      const resumeText = await fileService.extractTextFromFile(file);
      
      // Extract candidate information
      const candidateInfo = fileService.extractCandidateInfo(resumeText);
      
      // Create candidate in Redux store
      dispatch(createCandidate({
        ...candidateInfo,
        resumeText,
        uploadedFileName: file.name,
        uploadedAt: new Date().toISOString()
      }));
      
      setUploadedFile(file);
      
      dispatch(addNotification({
        type: 'success',
        title: 'Resume Uploaded Successfully',
        message: 'Your resume has been processed. Please complete your profile information.'
      }));
      
    } catch (error) {
      dispatch(addError(error.message));
    } finally {
      setUploading(false);
    }
    
    return false; // Prevent default upload behavior
  };

  const uploadProps = {
    name: 'resume',
    multiple: false,
    accept: '.pdf,.docx',
    beforeUpload: handleFileUpload,
    showUploadList: false,
    disabled: uploading
  };

  return (
    <Card className="resume-upload-card">
      <div className="upload-header">
        <Title level={3}>
          <FileTextOutlined /> Upload Your Resume
        </Title>
        <Text type="secondary">
          Upload your resume in PDF or DOCX format to get started
        </Text>
      </div>
      
      <div className="upload-area">
        {!uploadedFile ? (
          <Dragger {...uploadProps} className="resume-dragger">
            <p className="ant-upload-drag-icon">
              <InboxOutlined />
            </p>
            <p className="ant-upload-text">
              Click or drag your resume to this area to upload
            </p>
            <p className="ant-upload-hint">
              Supports PDF and DOCX files. Maximum file size: 10MB
            </p>
          </Dragger>
        ) : (
          <div className="upload-success">
            <Alert
              message="Resume Uploaded Successfully"
              description={`File: ${uploadedFile.name}`}
              type="success"
              showIcon
              action={
                <Button 
                  size="small" 
                  type="link"
                  onClick={() => {
                    setUploadedFile(null);
                  }}
                >
                  Upload Different File
                </Button>
              }
            />
          </div>
        )}
      </div>
      
      <div className="upload-guidelines">
        <Title level={5}>Guidelines:</Title>
        <ul>
          <li>Ensure your resume includes your name, email, and phone number</li>
          <li>Use a clear, readable format</li>
          <li>Include relevant experience and skills</li>
          <li>Keep file size under 10MB</li>
        </ul>
      </div>
    </Card>
  );
};

export default ResumeUpload;
