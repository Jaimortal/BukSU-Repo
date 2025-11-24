import { useState, useEffect } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import { LoginPage } from './components/LoginPage';
import { LandingPage } from './components/LandingPage';
import { ChatPage } from './components/ChatPage';
import { SettingsPage } from './components/SettingsPage';
import { FAQPage } from './components/FAQPage';
import { FloatingChatButton } from './components/FloatingChatButton';
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminDashboard } from './components/admin/AdminDashboard';

type Page = 'login' | 'landing' | 'chat' | 'settings' | 'faq' | 'admin-login' | 'admin-dashboard';
type UserType = 'student' | 'admin' | null;

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  isVoice?: boolean;
}

export interface Settings {
  darkMode: boolean;
  voiceInputEnabled: boolean;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [settings, setSettings] = useState<Settings>({
    darkMode: false,
    voiceInputEnabled: true,
  });
  const [userType, setUserType] = useState<UserType>(null);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedAuth = localStorage.getItem('buksu_auth');
    const savedMessages = localStorage.getItem('buksu_messages');
    const savedSettings = localStorage.getItem('buksu_settings');

    if (savedAuth) {
      const auth = JSON.parse(savedAuth);
      setIsLoggedIn(auth.isLoggedIn);
      setUserName(auth.userName);
      setUserType(auth.userType);
      if (auth.userType === 'admin') {
        setCurrentPage('admin-dashboard');
      } else {
        setCurrentPage('landing');
      }
    }

    if (savedMessages) {
      const parsedMessages = JSON.parse(savedMessages);
      setMessages(parsedMessages.map((msg: any) => ({
        ...msg,
        timestamp: new Date(msg.timestamp)
      })));
    }

    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  // Save settings to localStorage
  useEffect(() => {
    localStorage.setItem('buksu_settings', JSON.stringify(settings));
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  const handleLogin = (name: string, type: UserType) => {
    setIsLoggedIn(true);
    setUserName(name);
    setUserType(type);
    if (type === 'admin') {
      setCurrentPage('admin-dashboard');
    } else {
      setCurrentPage('landing');
    }
    localStorage.setItem('buksu_auth', JSON.stringify({ isLoggedIn: true, userName: name, userType: type }));
  };

  const handleAdminLogin = (email: string) => {
    handleLogin(email, 'admin');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName('');
    setUserType(null);
    setCurrentPage('login');
    localStorage.removeItem('buksu_auth');
  };

  const handleSendMessage = (text: string, isVoice: boolean = false) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date(),
      isVoice,
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);

    // Simulate bot response
    setTimeout(() => {
      const botResponse = generateBotResponse(text);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };
      const updatedMessages = [...newMessages, botMessage];
      setMessages(updatedMessages);
      localStorage.setItem('buksu_messages', JSON.stringify(updatedMessages));
    }, 1000);

    localStorage.setItem('buksu_messages', JSON.stringify(newMessages));
  };

  const generateBotResponse = (question: string): string => {
    const lowerQuestion = question.toLowerCase();

    // BukSU Knowledge Base
    if (lowerQuestion.includes('registrar') || lowerQuestion.includes('registration')) {
      return 'The Registrar\'s Office is located at the Admin Building, Room 102. Office hours are Monday to Friday, 8:00 AM - 5:00 PM.';
    }
    if (lowerQuestion.includes('clinic') || lowerQuestion.includes('health') || lowerQuestion.includes('medical')) {
      return 'The BukSU Clinic is located at the Student Services Building, Ground Floor. It\'s open from 8:00 AM to 5:00 PM on weekdays.';
    }
    if (lowerQuestion.includes('president')) {
      return 'The current President of Bukidnon State University is Dr. Oscar B. Cabañelez.';
    }
    if (lowerQuestion.includes('library')) {
      return 'The BukSU Library is located at the Learning Resource Center (LRC) Building. It\'s open Monday to Saturday, 7:30 AM - 7:00 PM.';
    }
    if (lowerQuestion.includes('cashier') || lowerQuestion.includes('payment')) {
      return 'The Cashier\'s Office is at the Admin Building, Room 105. You can make tuition payments there from 8:00 AM to 4:00 PM.';
    }
    if (lowerQuestion.includes('gym') || lowerQuestion.includes('gymnasium')) {
      return 'The BukSU Gymnasium is located near the College of Education Building. It\'s available for sports activities and university events.';
    }
    if (lowerQuestion.includes('canteen') || lowerQuestion.includes('cafeteria') || lowerQuestion.includes('food')) {
      return 'There are several canteens on campus. The main cafeteria is at the Student Center, and there are also food stalls near the College of Engineering and College of Education.';
    }
    if (lowerQuestion.includes('schedule') || lowerQuestion.includes('class')) {
      return 'You can check your class schedule through the BukSU Student Portal or visit the Registrar\'s Office for assistance.';
    }

    // Default response
    return 'I\'m here to help with information about BukSU! You can ask me about building locations, office hours, university officials, and general campus information. If I don\'t have the answer, please visit the Admin Building for more assistance.';
  };

  const handleClearHistory = () => {
    setMessages([]);
    localStorage.removeItem('buksu_messages');
  };

  if (!isLoggedIn) {
    if (currentPage === 'admin-login') {
      return (
        <div className="relative">
          <AdminLogin onLogin={handleAdminLogin} />
          {/* Back to Student Login Button */}
          <button
            onClick={() => setCurrentPage('login')}
            className="fixed top-4 left-4 flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-lg transition-colors text-sm border border-white/20 z-50"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Student Login
          </button>
        </div>
      );
    }
    return (
      <div className="relative">
        <LoginPage onLogin={(name) => handleLogin(name, 'student')} />
        {/* Admin Login Access Button */}
        <button
          onClick={() => setCurrentPage('admin-login')}
          className="fixed top-4 right-4 flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-lg transition-colors text-sm border border-white/20 z-50"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          Admin Login
        </button>
      </div>
    );
  }

  // Admin Dashboard
  if (userType === 'admin' && currentPage === 'admin-dashboard') {
    return <AdminDashboard adminEmail={userName} onLogout={handleLogout} />;
  }

  // Student/Visitor Interface
  return (
    <div className={`min-h-screen ${settings.darkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-gradient-to-br from-white to-blue-50 dark:from-gray-900 dark:to-gray-800 transition-colors">
        {currentPage === 'landing' && (
          <LandingPage
            userName={userName}
            onStartChat={() => setCurrentPage('chat')}
            onNavigateToFAQ={() => setCurrentPage('faq')}
            onNavigateToSettings={() => setCurrentPage('settings')}
            onLogout={handleLogout}
          />
        )}
        {currentPage === 'chat' && (
          <ChatPage
            messages={messages}
            onSendMessage={handleSendMessage}
            onBack={() => setCurrentPage('landing')}
            voiceEnabled={settings.voiceInputEnabled}
            darkMode={settings.darkMode}
            onNavigateToSettings={() => setCurrentPage('settings')}
          />
        )}
        {currentPage === 'settings' && (
          <SettingsPage
            settings={settings}
            onUpdateSettings={setSettings}
            onBack={() => setCurrentPage('landing')}
            onLogout={handleLogout}
            onClearHistory={handleClearHistory}
          />
        )}
        {currentPage === 'faq' && (
          <FAQPage
            onBack={() => setCurrentPage('landing')}
            onAskQuestion={(question) => {
              handleSendMessage(question);
              setCurrentPage('chat');
            }}
          />
        )}

        {/* Floating Chat Button - Only show on non-chat pages */}
        {currentPage !== 'chat' && (
          <FloatingChatButton onClick={() => setCurrentPage('chat')} />
        )}
      </div>
    </div>
  );
}