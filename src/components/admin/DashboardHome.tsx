import { MessageCircle, MessageSquare, HelpCircle, Clock } from 'lucide-react';

interface DashboardStats {
  totalFeedback: number;
  totalChatbotEntries: number;
  totalFAQs: number;
  lastUpdated: Date;
}

interface DashboardHomeProps {
  stats: DashboardStats;
}

export function DashboardHome({ stats }: DashboardHomeProps) {
  const statCards = [
    {
      title: 'Total Feedback',
      value: stats.totalFeedback,
      icon: MessageCircle,
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Chatbot Entries',
      value: stats.totalChatbotEntries,
      icon: MessageSquare,
      color: 'from-[#4e92b6] to-[#6ba8ca]',
    },
    {
      title: 'Tips & FAQs',
      value: stats.totalFAQs,
      icon: HelpCircle,
      color: 'from-[#151b32] to-[#4e92b6]',
    },
    {
      title: 'Last Updated',
      value: stats.lastUpdated.toLocaleDateString(),
      icon: Clock,
      color: 'from-gray-500 to-gray-600',
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-gray-900 dark:text-white mb-2">Dashboard Overview</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Welcome to BukSU AI Chatbot Admin Panel
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${card.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">{card.title}</p>
              <p className="text-gray-900 dark:text-white">{card.value}</p>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <h2 className="text-gray-900 dark:text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <button className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left">
            <MessageSquare className="w-6 h-6 text-[#4e92b6] mb-2" />
            <p className="text-gray-900 dark:text-white mb-1">Add Chatbot Entry</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Create new Q&A</p>
          </button>
          <button className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left">
            <MessageCircle className="w-6 h-6 text-[#4e92b6] mb-2" />
            <p className="text-gray-900 dark:text-white mb-1">View Feedback</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Check user messages</p>
          </button>
          <button className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left">
            <HelpCircle className="w-6 h-6 text-[#4e92b6] mb-2" />
            <p className="text-gray-900 dark:text-white mb-1">Manage FAQs</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Edit tips & FAQs</p>
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <h2 className="text-gray-900 dark:text-white mb-4">Recent Activity</h2>
        <div className="space-y-4">
          <div className="flex items-start gap-3 pb-4 border-b border-gray-200 dark:border-gray-700">
            <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
            <div className="flex-1">
              <p className="text-gray-900 dark:text-white text-sm">System initialized successfully</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Just now</p>
            </div>
          </div>
          <div className="flex items-start gap-3 pb-4 border-b border-gray-200 dark:border-gray-700">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
            <div className="flex-1">
              <p className="text-gray-900 dark:text-white text-sm">Admin logged in</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Today</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-gray-400 rounded-full mt-2"></div>
            <div className="flex-1">
              <p className="text-gray-900 dark:text-white text-sm">Dashboard ready for management</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Today</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
