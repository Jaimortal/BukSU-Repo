import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, Mic, MicOff, Settings } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ChatMessage } from './ChatMessage';
import type { Message } from '../App';
import logoImage from './Image/logo.png';

interface ChatPageProps {
  messages: Message[];
  onSendMessage: (text: string, isVoice: boolean) => void;
  onBack: () => void;
  onNavigateToSettings: () => void;
  voiceEnabled: boolean;
  darkMode: boolean;
}

export function ChatPage({ messages, onSendMessage, onBack, onNavigateToSettings, voiceEnabled, darkMode }: ChatPageProps) {
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim()) {
      onSendMessage(inputText.trim(), false);
      setInputText('');
      inputRef.current?.focus();
    }
  };

  const handleVoiceInput = () => {
    if (!voiceEnabled) return;

    setIsRecording(true);
    
    // Simulate voice recording (in real app, would use Web Speech API)
    setTimeout(() => {
      setIsRecording(false);
      const sampleQuestions = [
        "Where is the registrar's office?",
        "Where can I find the BukSU clinic?",
        "Who is the current president of BukSU?",
        "Where is the library located?",
      ];
      const randomQuestion = sampleQuestions[Math.floor(Math.random() * sampleQuestions.length)];
      onSendMessage(randomQuestion, true);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-white to-blue-50 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 px-4 py-4">
        <div className="flex items-center gap-4 mt-8">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="text-gray-600 dark:text-gray-300"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex items-center gap-3 flex-1">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full shadow-lg overflow-hidden">
              <img src={logoImage} alt="Four Axis Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <h2 className="text-gray-900 dark:text-white">BukSU AI Chatbot</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">Online • Ready to help</p>
            </div>
          </div>
          <Button
              variant="ghost"
              size="icon"
              onClick={onNavigateToSettings}
              className="text-gray-600 dark:text-gray-300"
            >
            <Settings className="w-5 h-5" />
          </Button>
        </div>
      </header>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-4">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full shadow-lg overflow-hidden">
              <img src={logoImage} alt="Four Axis Logo" className="w-full h-full object-contain" />
            </div>
            <h3 className="text-gray-900 dark:text-white mb-2">Welcome to BukSU AI Chatbot Assistant!</h3>
            <p className="text-gray-600 dark:text-gray-400 max-w-md mb-6">
              Ask me anything about BukSU - building locations, office hours, university information, and more!
            </p>
            <div className="grid gap-2 w-full max-w-md">
              <button
                onClick={() => onSendMessage("Where is the registrar's office?", false)}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left"
              >
                📍 Where is the registrar's office?
              </button>
              <button
                onClick={() => onSendMessage("Where can I find the BukSU clinic?", false)}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left"
              >
                🏥 Where can I find the BukSU clinic?
              </button>
              <button
                onClick={() => onSendMessage("Who is the current president of BukSU?", false)}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left"
              >
                👤 Who is the current president of BukSU?
              </button>
            </div>
            <p className="text-gray-600 dark:text-gray-400 max-w-md mt-6 font-bold">
              ❗Low Price. High Performance.
            </p>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Voice Recording Indicator */}
      {isRecording && (
        <div className="px-4 py-2 bg-[#4e92b6]/10 dark:bg-[#4e92b6]/20 border-t border-[#4e92b6]/30 dark:border-[#4e92b6]/50">
          <div className="flex items-center gap-3 text-[#151b32] dark:text-[#4e92b6]">
            <div className="w-3 h-3 bg-[#4e92b6] rounded-full animate-pulse"></div>
            <span className="text-sm">Listening...</span>
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <Input
            ref={inputRef}
            type="text"
            placeholder="Ask me about BukSU..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            disabled={isRecording}
          />
          
          {voiceEnabled && (
            <Button
              type="button"
              size="icon"
              variant={isRecording ? "destructive" : "outline"}
              onClick={handleVoiceInput}
              disabled={isRecording}
              className={isRecording ? "animate-pulse" : ""}
            >
              {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </Button>
          )}

          <Button
            type="submit"
            size="icon"
            disabled={!inputText.trim() || isRecording}
            className="bg-gradient-to-r from-[#151b32] to-[#4e92b6] hover:from-[#1a2342] hover:to-[#3d7a98] text-white"
          >
            <Send className="w-5 h-5" />
          </Button>
        </form>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
          {voiceEnabled ? 'Type or use voice input to ask questions' : 'Type your question to get started'}
        </p>
      </div>
    </div>
  );
}