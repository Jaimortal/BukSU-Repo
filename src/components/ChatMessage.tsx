import { Bot, User, Mic } from 'lucide-react';
import type { Message } from '../App';

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.sender === 'user';
  const time = message.timestamp.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'} animate-in fade-in slide-in-from-bottom-4 duration-300`}>
      {/* Avatar */}
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
        isUser 
          ? 'bg-gradient-to-br from-[#4e92b6] to-[#6ba8ca]' 
          : 'bg-gradient-to-br from-[#151b32] to-[#4e92b6]'
      }`}>
        {isUser ? (
          <User className="w-5 h-5 text-white" />
        ) : (
          <Bot className="w-5 h-5 text-white" />
        )}
      </div>

      {/* Message Bubble */}
      <div className={`flex flex-col max-w-[75%] sm:max-w-[60%] ${isUser ? 'items-end' : 'items-start'}`}>
        <div className={`rounded-2xl px-4 py-3 ${
          isUser
            ? 'bg-gradient-to-br from-[#4e92b6] to-[#6ba8ca] text-white rounded-tr-sm'
            : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-tl-sm shadow-sm'
        }`}>
          {message.isVoice && (
            <div className="flex items-center gap-2 mb-1 text-xs opacity-75">
              <Mic className="w-3 h-3" />
              <span>Voice message</span>
            </div>
          )}
          <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
            {message.text}
          </p>
        </div>
        <span className={`text-xs text-gray-500 dark:text-gray-400 mt-1 ${isUser ? 'mr-2' : 'ml-2'}`}>
          {time}
        </span>
      </div>
    </div>
  );
}