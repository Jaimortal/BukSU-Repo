import { useState } from 'react';
import { Search, Eye, Check, X } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';

export interface Feedback {
  id: string;
  userName: string;
  message: string;
  timestamp: Date;
  status: 'unread' | 'read' | 'resolved';
}

interface FeedbackViewerProps {
  feedbackList: Feedback[];
  onUpdateStatus: (id: string, status: 'read' | 'resolved') => void;
}

export function FeedbackViewer({ feedbackList, onUpdateStatus }: FeedbackViewerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'unread' | 'read' | 'resolved'>('all');
  const [selectedFeedback, setSelectedFeedback] = useState<Feedback | null>(null);

  const filteredFeedback = feedbackList.filter((feedback) => {
    const matchesSearch = 
      feedback.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      feedback.message.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || feedback.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'unread':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      case 'read':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'resolved':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-gray-900 dark:text-white mb-2">User Feedback</h1>
        <p className="text-gray-600 dark:text-gray-400">
          View and manage feedback from students and visitors
        </p>
      </div>

      {/* Search and Filter */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Search feedback..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={filterStatus === 'all' ? 'default' : 'outline'}
              onClick={() => setFilterStatus('all')}
              className={filterStatus === 'all' ? 'bg-gradient-to-r from-[#151b32] to-[#4e92b6]' : ''}
            >
              All
            </Button>
            <Button
              variant={filterStatus === 'unread' ? 'default' : 'outline'}
              onClick={() => setFilterStatus('unread')}
              className={filterStatus === 'unread' ? 'bg-gradient-to-r from-[#151b32] to-[#4e92b6]' : ''}
            >
              Unread
            </Button>
            <Button
              variant={filterStatus === 'read' ? 'default' : 'outline'}
              onClick={() => setFilterStatus('read')}
              className={filterStatus === 'read' ? 'bg-gradient-to-r from-[#151b32] to-[#4e92b6]' : ''}
            >
              Read
            </Button>
            <Button
              variant={filterStatus === 'resolved' ? 'default' : 'outline'}
              onClick={() => setFilterStatus('resolved')}
              className={filterStatus === 'resolved' ? 'bg-gradient-to-r from-[#151b32] to-[#4e92b6]' : ''}
            >
              Resolved
            </Button>
          </div>
        </div>
      </div>

      {/* Feedback Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Message Preview
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Date/Time
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredFeedback.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                    No feedback found
                  </td>
                </tr>
              ) : (
                filteredFeedback.map((feedback) => (
                  <tr 
                    key={feedback.id} 
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer"
                    onClick={() => setSelectedFeedback(feedback)}
                  >
                    <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                      {feedback.userName}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                      {feedback.message.length > 60
                        ? `${feedback.message.substring(0, 60)}...`
                        : feedback.message}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                      {feedback.timestamp.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <Badge className={getStatusColor(feedback.status)}>
                        {feedback.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedFeedback(feedback);
                        }}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Feedback Detail Modal */}
      <Dialog open={!!selectedFeedback} onOpenChange={() => setSelectedFeedback(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Feedback Details</DialogTitle>
          </DialogHeader>
          {selectedFeedback && (
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">User</p>
                <p className="text-gray-900 dark:text-white">{selectedFeedback.userName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Message</p>
                <p className="text-gray-900 dark:text-white">{selectedFeedback.message}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Date & Time</p>
                <p className="text-gray-900 dark:text-white">
                  {selectedFeedback.timestamp.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Status</p>
                <Badge className={getStatusColor(selectedFeedback.status)}>
                  {selectedFeedback.status}
                </Badge>
              </div>
              <div className="flex gap-2 pt-4">
                {selectedFeedback.status !== 'read' && (
                  <Button
                    onClick={() => {
                      onUpdateStatus(selectedFeedback.id, 'read');
                      setSelectedFeedback(null);
                    }}
                    className="bg-gradient-to-r from-[#151b32] to-[#4e92b6]"
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Mark as Read
                  </Button>
                )}
                {selectedFeedback.status !== 'resolved' && (
                  <Button
                    onClick={() => {
                      onUpdateStatus(selectedFeedback.id, 'resolved');
                      setSelectedFeedback(null);
                    }}
                    variant="outline"
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Mark as Resolved
                  </Button>
                )}
                <Button
                  onClick={() => setSelectedFeedback(null)}
                  variant="outline"
                >
                  <X className="w-4 h-4 mr-2" />
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
