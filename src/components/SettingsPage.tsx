import { ArrowLeft, Moon, Sun, Mic, Trash2, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import type { Settings } from '../App';

interface SettingsPageProps {
  settings: Settings;
  onUpdateSettings: (settings: Settings) => void;
  onBack: () => void;
  onLogout: () => void;
  onClearHistory: () => void;
}

export function SettingsPage({
  settings,
  onUpdateSettings,
  onBack,
  onLogout,
  onClearHistory,
}: SettingsPageProps) {
  const handleToggleDarkMode = () => {
    onUpdateSettings({ ...settings, darkMode: !settings.darkMode });
  };

  const handleToggleVoiceInput = () => {
    onUpdateSettings({ ...settings, voiceInputEnabled: !settings.voiceInputEnabled });
  };

  const handleClearHistory = () => {
    if (confirm('Are you sure you want to clear all chat history? This action cannot be undone.')) {
      onClearHistory();
    }
  };

  const handleLogout = () => {
    if (confirm('Are you sure you want to log out?')) {
      onLogout();
    }
  };

  return (
    <div className="max-h-cover bg-gradient-to-br from-white to-blue-50 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 px-4 py-4 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="text-gray-600 dark:text-gray-300"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-gray-900 dark:text-white">Settings</h1>
        </div>
      </header>

      {/* Settings Content */}
      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Appearance */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h2 className="text-gray-900 dark:text-white mb-4">Appearance</h2>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {settings.darkMode ? (
                <Moon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              ) : (
                <Sun className="w-5 h-5 text-gray-600" />
              )}
              <div>
                <Label htmlFor="dark-mode" className="text-gray-900 dark:text-white cursor-pointer">
                  Dark Mode
                </Label>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Use dark theme for better viewing at night
                </p>
              </div>
            </div>

            {/* Tailwind Checkbox as Switch */}
            <input
              type="checkbox"
              id="dark-mode"
              checked={settings.darkMode}
              onChange={handleToggleDarkMode}
              className="w-11 h-6 rounded-full bg-gray-300 dark:bg-gray-700 relative appearance-none cursor-pointer
                         before:content-[''] before:absolute before:w-5 before:h-5 before:bg-white before:rounded-full
                         before:top-[2px] before:left-[2px] before:transition-all checked:bg-blue-600
                         checked:before:translate-x-full"
            />
          </div>
        </div>

        {/* Voice Input */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h2 className="text-gray-900 dark:text-white mb-4">Voice Input</h2>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Mic className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              <div>
                <Label htmlFor="voice-input" className="text-gray-900 dark:text-white cursor-pointer">
                  Enable Voice Input
                </Label>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Ask questions using your microphone
                </p>
              </div>
            </div>

            {/* Tailwind Checkbox as Switch */}
            <input
              type="checkbox"
              id="voice-input"
              checked={settings.voiceInputEnabled}
              onChange={handleToggleVoiceInput}
              className="w-11 h-6 rounded-full bg-gray-300 dark:bg-gray-700 relative appearance-none cursor-pointer
                         before:content-[''] before:absolute before:w-5 before:h-5 before:bg-white before:rounded-full
                         before:top-[2px] before:left-[2px] before:transition-all checked:bg-blue-600
                         checked:before:translate-x-full"
            />
          </div>
        </div>

        {/* Data Management */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h2 className="text-gray-900 dark:text-white mb-4">Data Management</h2>
          
          <div className="space-y-4">
            <Button
              variant="outline"
              onClick={handleClearHistory}
              className="w-full justify-start text-red-600 border-red-200 hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/20"
            >
              <Trash2 className="w-5 h-5 mr-3" />
              Clear Chat History
            </Button>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              This will permanently delete all your conversations with the assistant
            </p>
          </div>
        </div>

        {/* About */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h2 className="text-gray-900 dark:text-white mb-4">About</h2>
          
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Version</span>
              <span className="text-gray-900 dark:text-white">1.0.0 (MVP)</span>
            </div>
            <Separator />
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Powered By</span>
              <span className="text-gray-900 dark:text-white">Four Axis</span>
            </div>
            <Separator />
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Institution</span>
              <span className="text-gray-900 dark:text-white">Bukidnon State University</span>
            </div>
            <Separator />
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Platform</span>
              <span className="text-gray-900 dark:text-white">Web Application</span>
            </div>
          </div>
        </div>

        {/* Account */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h2 className="text-gray-900 dark:text-white mb-4">Account</h2>
          
          <Button
            variant="outline"
            onClick={handleLogout}
            className="w-full justify-start text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Log Out
          </Button>
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-gray-500 dark:text-gray-400 py-4">
          <p>© 2024 Bukidnon State University</p>
          <p className="mt-1">AI-Powered Student Assistance Chatbot</p>
        </div>
      </main>
    </div>
  );
}
