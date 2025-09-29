import React from 'react';
import { Result, Button } from 'antd';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
    
    // Log error to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Error caught by boundary:', error, errorInfo);
    }
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <Result
            status="500"
            title="Oops! Something went wrong"
            subTitle="We're sorry for the inconvenience. Please try refreshing the page."
            extra={
              <div>
                <Button type="primary" onClick={this.handleReload}>
                  Refresh Page
                </Button>
                {process.env.NODE_ENV === 'development' && (
                  <details style={{ marginTop: 16, textAlign: 'left' }}>
                    <summary>Error Details (Development Only)</summary>
                    <pre style={{ whiteSpace: 'pre-wrap', marginTop: 8 }}>
                      {this.state.error && this.state.error.toString()}
                      <br />
                      {this.state.errorInfo.componentStack}
                    </pre>
                  </details>
                )}
              </div>
            }
          />
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
