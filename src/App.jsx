import React, { useState, useEffect } from 'react';
import { GoogleOAuthProvider } from '@react-oauth/google';
import GoogleAuth from './components/GoogleAuth';
import Header from './components/Header';
import DataEntryForm from './components/DataEntryForm';
import { appendToSheet, checkSheetExists, createSheetHeaders } from './utils/googleSheets';

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

function App() {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedToken = localStorage.getItem('accessToken');
    
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
      setAccessToken(savedToken);
    }
  }, []);

  const handleLoginSuccess = async (userInfo, credential) => {
    setUser(userInfo);
    setAccessToken(credential);
    localStorage.setItem('user', JSON.stringify(userInfo));
    localStorage.setItem('accessToken', credential);

    try {
      const exists = await checkSheetExists(credential);
      if (exists) {
        await createSheetHeaders(credential);
      }
    } catch (error) {
      console.error('Error initializing sheet:', error);
    }
  };

  const handleSignOut = () => {
    setUser(null);
    setAccessToken(null);
    localStorage.removeItem('user');
    localStorage.removeItem('accessToken');
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleFormSubmit = async (formData) => {
    setIsSubmitting(true);
    
    try {
      await appendToSheet(accessToken, formData);
      showNotification('Data successfully saved to Google Sheets!', 'success');
    } catch (error) {
      console.error('Error submitting form:', error);
      showNotification(
        error.message || 'Failed to save data. Please check your configuration and try again.',
        'error'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!CLIENT_ID) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl">
          <div className="flex items-center space-x-3 mb-4">
            <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <h2 className="text-2xl font-bold text-gray-900">Configuration Required</h2>
          </div>
          <div className="space-y-4 text-gray-700">
            <p>Please configure your Google API credentials to use this application.</p>
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              <p className="font-semibold">Setup Steps:</p>
              <ol className="list-decimal list-inside space-y-2 text-sm">
                <li>Go to <a href="https://console.cloud.google.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Google Cloud Console</a></li>
                <li>Create a new project or select an existing one</li>
                <li>Enable the Google Sheets API</li>
                <li>Create OAuth 2.0 credentials (Web application)</li>
                <li>Add <code className="bg-gray-200 px-2 py-1 rounded">http://localhost:5173</code> to authorized JavaScript origins</li>
                <li>Create an API Key and restrict it to Google Sheets API</li>
                <li>Create a Google Sheet and copy its ID from the URL</li>
                <li>Copy <code className="bg-gray-200 px-2 py-1 rounded">.env.example</code> to <code className="bg-gray-200 px-2 py-1 rounded">.env</code></li>
                <li>Fill in your credentials in the <code className="bg-gray-200 px-2 py-1 rounded">.env</code> file</li>
                <li>Restart the development server</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <GoogleOAuthProvider clientId={CLIENT_ID}>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        {!user ? (
          <GoogleAuth onLoginSuccess={handleLoginSuccess} />
        ) : (
          <>
            <Header user={user} onSignOut={handleSignOut} />
            <DataEntryForm onSubmit={handleFormSubmit} isSubmitting={isSubmitting} />
          </>
        )}

        {notification && (
          <div className="fixed bottom-4 right-4 z-50 animate-slide-up">
            <div className={`rounded-lg shadow-lg p-4 max-w-md ${
              notification.type === 'success' 
                ? 'bg-green-500 text-white' 
                : 'bg-red-500 text-white'
            }`}>
              <div className="flex items-center space-x-3">
                {notification.type === 'success' ? (
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                )}
                <p className="font-medium">{notification.message}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </GoogleOAuthProvider>
  );
}

export default App;
