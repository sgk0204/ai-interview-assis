import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { ConfigProvider } from 'antd';
import { store, persistor } from './redux/store';
import MainLayout from './components/Layout/MainLayout';
import ErrorBoundary from './components/Common/ErrorBoundary';
import WelcomeBackModal from './components/Common/WelcomeBackModal';
import LoadingSpinner from './components/Common/LoadingSpinner';
import './styles/globals.css';

// Ant Design theme configuration
const theme = {
  token: {
    colorPrimary: '#1890ff',
    borderRadius: 6,
    fontSize: 14,
  },
  components: {
    Button: {
      borderRadius: 6,
    },
    Card: {
      borderRadius: 8,
    },
    Table: {
      borderRadius: 8,
    },
  },
};

function App() {
  useEffect(() => {
    // Check for incomplete interviews on app load
    const hasIncomplete = localStorage.getItem('ai-interview-assistant');
    if (hasIncomplete) {
      try {
        const state = JSON.parse(hasIncomplete);
        if (state?.candidates?.currentCandidate?.status === 'in_progress') {
          // Will be handled by WelcomeBackModal
          console.log('Found incomplete interview');
        }
      } catch (error) {
        console.error('Error parsing stored state:', error);
      }
    }
  }, []);

  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingSpinner message="Loading application..." />} persistor={persistor}>
        <ConfigProvider theme={theme}>
          <ErrorBoundary>
            <div className="App">
              <MainLayout />
              <WelcomeBackModal />
            </div>
          </ErrorBoundary>
        </ConfigProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;