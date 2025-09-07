import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import LoginPage from '@/components/LoginPage';
import Dashboard from '@/components/Dashboard/Dashboard';
import { Toaster } from '@/components/ui/toaster';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const authStatus = localStorage.getItem('tts_authenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (success) => {
    if (success) {
      setIsAuthenticated(true);
      localStorage.setItem('tts_authenticated', 'true');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('tts_authenticated');
  };

  return (
    <>
      <Helmet>
        <title>TTS Analysis Studio - Multi-Language Text to Speech</title>
        <meta name="description" content="Advanced text-to-speech analysis platform supporting Hindi, English, and Tamil with MP3 conversion and email sharing capabilities." />
        <meta property="og:title" content="TTS Analysis Studio - Multi-Language Text to Speech" />
        <meta property="og:description" content="Advanced text-to-speech analysis platform supporting Hindi, English, and Tamil with MP3 conversion and email sharing capabilities." />
      </Helmet>
      
      <div className="min-h-screen">
        {!isAuthenticated ? (
          <LoginPage onLogin={handleLogin} />
        ) : (
          <Dashboard onLogout={handleLogout} />
        )}
        <Toaster />
      </div>
    </>
  );
}

export default App;