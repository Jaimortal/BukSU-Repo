import { MessageCircle, HelpCircle, Settings, LogOut, MapPin, Users, BookOpen } from 'lucide-react';
import { Button } from './ui/button';
import logoImage from './Image/logo.png';

interface LandingPageProps {
  userName: string;
  onStartChat: () => void;
  onNavigateToFAQ: () => void;
  onNavigateToSettings: () => void;
  onLogout: () => void;
}

export function LandingPage({
  userName,
  onStartChat,
  onNavigateToFAQ,
  onNavigateToSettings,
  onLogout,
}: LandingPageProps) {
  return (
    <div className="min-h-cover bg-gradient-to-br from-white to-blue-50 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center rounded-full shadow-lg overflow-hidden">
                <img src={logoImage} alt="Four Axis Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <h1 className="text-[#151b32] dark:text-[#4e92b6]">BukSU AI Chatbot Assistant</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Welcome, {userName}!</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={onNavigateToSettings}
                className="text-gray-600 dark:text-gray-300"
              >
                <Settings className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onLogout}
                className="text-gray-600 dark:text-gray-300"
              >
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-24 h-24 mb-4 bg-white rounded-full shadow-lg overflow-hidden">
            <img src={logoImage} alt="Four Axis Logo" className="w-full h-full object-contain" />
          </div>
          <h2 className="text-[#151b32] dark:text-white mb-4">
            Your BukSU Campus Assistant
          </h2>
          <p className="text-gray-700 dark:text-gray-300 max-w-2xl mx-auto mb-8">
            Get instant answers about campus locations, office hours, university officials, 
            and general information about Bukidnon State University. Powered by Four Axis AI technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={onStartChat}
              className="bg-gradient-to-r from-[#151b32] to-[#4e92b6] hover:from-[#1a2342] hover:to-[#3d7a98] text-white px-8 py-6"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Start Chatting
            </Button>
            <Button
              onClick={onNavigateToFAQ}
              variant="outline"
              className="border-[#4e92b6] text-[#151b32] hover:bg-blue-50 dark:border-[#4e92b6] dark:text-[#4e92b6] dark:hover:bg-gray-800 px-8 py-6"
            >
              <HelpCircle className="w-5 h-5 mr-2" />
              View Tips & FAQs
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="w-12 h-12 bg-[#4e92b6]/20 dark:bg-[#4e92b6]/30 rounded-lg flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6 text-[#151b32] dark:text-[#4e92b6]" />
            </div>
            <h3 className="text-gray-900 dark:text-white mb-2">Find Locations</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Discover where campus buildings, offices, and facilities are located
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="w-12 h-12 bg-[#4e92b6]/20 dark:bg-[#4e92b6]/30 rounded-lg flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-[#151b32] dark:text-[#4e92b6]" />
            </div>
            <h3 className="text-gray-900 dark:text-white mb-2">University Info</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Learn about university officials, departments, and services
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="w-12 h-12 bg-[#4e92b6]/20 dark:bg-[#4e92b6]/30 rounded-lg flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6 text-[#151b32] dark:text-[#4e92b6]" />
            </div>
            <h3 className="text-gray-900 dark:text-white mb-2">Office Hours</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Check when offices and facilities are open for students
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="w-12 h-12 bg-[#4e92b6]/20 dark:bg-[#4e92b6]/30 rounded-lg flex items-center justify-center mb-4">
              <MessageCircle className="w-6 h-6 text-[#151b32] dark:text-[#4e92b6]" />
            </div>
            <h3 className="text-gray-900 dark:text-white mb-2">Voice Input</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Ask questions using voice or text for quick answers
            </p>
          </div>
        </div>

        {/* About BukSU */}
        <div className="bg-gradient-to-r from-[#151b32] to-[#4e92b6] rounded-2xl p-8 text-white shadow-xl">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 mb-4 bg-transparent rounded-full shadow-lg overflow-hidden">
              <img src={logoImage} alt="Four Axis Logo" className="w-full h-full object-contain" />
            </div>
            <h3 className="mb-4">About Bukidnon State University</h3>
            <p className="opacity-90 leading-relaxed">
              Bukidnon State University (BukSU) is a state university in Malaybalay, Bukidnon, Philippines. 
              It is mandated to provide advanced instruction in agriculture, forestry, science and technology, 
              education, arts, and other related fields. The university is committed to producing competent 
              graduates who will contribute to the development of the region and the nation.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}