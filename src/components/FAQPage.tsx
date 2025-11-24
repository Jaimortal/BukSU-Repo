import { ArrowLeft, MessageCircle, MapPin, Clock, Phone, Mail, Mic } from 'lucide-react';
import { Button } from './ui/button';

interface FAQPageProps {
  onBack: () => void;
  onAskQuestion: (question: string) => void;
}

export function FAQPage({ onBack, onAskQuestion }: FAQPageProps) {
  const sampleQuestions = [
    {
      category: 'Locations',
      icon: MapPin,
      questions: [
        "Where is the registrar's office?",
        "Where can I find the BukSU clinic?",
        "Where is the library located?",
        "Where is the gymnasium?",
        "Where can I find the canteen?",
        "Where is the cashier's office?",
      ],
    },
    {
      category: 'University Information',
      icon: Phone,
      questions: [
        "Who is the current president of BukSU?",
        "What are the colleges in BukSU?",
        "What is BukSU's vision and mission?",
        "When was BukSU established?",
      ],
    },
    {
      category: 'Services',
      icon: Clock,
      questions: [
        "What are the library hours?",
        "When is the registrar's office open?",
        "What are the clinic operating hours?",
        "How do I check my class schedule?",
      ],
    },
  ];

  const tips = [
    {
      icon: MessageCircle,
      title: 'Be Specific',
      description: 'Ask clear questions like "Where is Building A?" instead of just "building"',
    },
    {
      icon: Mic,
      title: 'Use Voice Input',
      description: 'Tap the microphone icon to ask questions hands-free',
    },
    {
      icon: Clock,
      title: 'Chat History',
      description: 'All your conversations are saved so you can refer back to them anytime',
    },
    {
      icon: Mail,
      title: 'Can\'t Find What You Need?',
      description: 'Visit the Admin Building or contact IT Services for additional support',
    },
  ];

  return (
    <div className="min-h-cover bg-gradient-to-br from-white to-blue-50 dark:from-gray-900 dark:to-gray-800">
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
          <h1 className="text-gray-900 dark:text-white">Tips & FAQs</h1>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 py-6 space-y-8">
        {/* Tips Section */}
        <div>
          <h2 className="text-gray-900 dark:text-white mb-4">💡 Tips for Better Results</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {tips.map((tip, index) => {
              const Icon = tip.icon;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-200 dark:border-gray-700"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#151b32] to-[#4e92b6] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 dark:text-white mb-1">{tip.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{tip.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sample Questions */}
        <div>
          <h2 className="text-gray-900 dark:text-white mb-4">❓ Sample Questions You Can Ask</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Click on any question below to ask the chatbot directly
          </p>

          <div className="space-y-6">
            {sampleQuestions.map((category, categoryIndex) => {
              const Icon = category.icon;
              return (
                <div
                  key={categoryIndex}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-[#4e92b6]/20 dark:bg-[#4e92b6]/30 rounded-lg flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#151b32] dark:text-[#4e92b6]" />
                    </div>
                    <h3 className="text-gray-900 dark:text-white">{category.category}</h3>
                  </div>

                  <div className="space-y-2">
                    {category.questions.map((question, questionIndex) => (
                      <button
                        key={questionIndex}
                        onClick={() => onAskQuestion(question)}
                        className="w-full text-left px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-600 transition-colors group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-gray-700 dark:text-gray-300">{question}</span>
                          <MessageCircle className="w-4 h-4 text-gray-400 group-hover:text-[#4e92b6] dark:group-hover:text-[#4e92b6] transition-colors" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Additional Help */}
        <div className="bg-gradient-to-r from-[#151b32] to-[#4e92b6] rounded-xl p-6 text-white">
          <h3 className="mb-2">Need More Help?</h3>
          <p className="opacity-90 mb-4">
            If you can't find the information you're looking for, you can visit these offices:
          </p>
          <ul className="space-y-2 text-sm opacity-90">
            <li>📍 Admin Building - Information Desk</li>
            {/* <li>💻 IT Services - Technical Support</li> */}
            <li>📞 Contact: (088) 813-5661</li>
            <li>📧 Email: info@buksu.edu.ph</li>
          </ul>
        </div>
      </main>
    </div>
  );
}