import { useState, useEffect } from 'react';
import { AdminSidebar } from './AdminSidebar';
import { DashboardHome } from './DashboardHome';
import { FeedbackViewer, type Feedback } from './FeedbackViewer';
import { ChatbotDataManager, type ChatbotEntry } from './ChatbotDataManager';
import { TipsFAQsManager, type TipFAQ } from './TipsFAQsManager';
import { FooterContactsEditor, type FooterContacts } from './FooterContactsEditor';
import { AdminSettings } from './AdminSettings';

interface AdminDashboardProps {
  adminEmail: string;
  onLogout: () => void;
}

export function AdminDashboard({ adminEmail, onLogout }: AdminDashboardProps) {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);

  // Feedback State
  const [feedbackList, setFeedbackList] = useState<Feedback[]>(() => {
    const saved = localStorage.getItem('admin_feedback');
    return saved ? JSON.parse(saved) : [
      {
        id: '1',
        userName: 'Juan Dela Cruz',
        message: 'The chatbot was very helpful in finding the registrar\'s office. Thank you!',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        status: 'unread' as const,
      },
      {
        id: '2',
        userName: 'Maria Santos',
        message: 'Can you add information about parking areas? I couldn\'t find it.',
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
        status: 'unread' as const,
      },
      {
        id: '3',
        userName: 'Pedro Reyes',
        message: 'Great service! The voice input feature is amazing.',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
        status: 'read' as const,
      },
    ];
  });

  // Chatbot Entries State
  const [chatbotEntries, setChatbotEntries] = useState<ChatbotEntry[]>(() => {
    const saved = localStorage.getItem('admin_chatbot_entries');
    return saved ? JSON.parse(saved) : [
      {
        id: '1',
        question: 'Where is the registrar\'s office?',
        response: 'The Registrar\'s Office is located in the Admin Building, Room 102, on the ground floor.',
        category: 'location',
        lastUpdated: new Date(),
      },
      {
        id: '2',
        question: 'Where can I find the BukSU clinic?',
        response: 'The BukSU University Clinic is located in the Student Services Building, near the gymnasium.',
        category: 'location',
        lastUpdated: new Date(),
      },
      {
        id: '3',
        question: 'Who is the current president of BukSU?',
        response: 'The current president of Bukidnon State University is Dr. Oscar B. Cabañelez.',
        category: 'university-info',
        lastUpdated: new Date(),
      },
    ];
  });

  // Tips & FAQs State
  const [tipsFAQs, setTipsFAQs] = useState<TipFAQ[]>(() => {
    const saved = localStorage.getItem('admin_tips_faqs');
    return saved ? JSON.parse(saved) : [
      {
        id: '1',
        title: 'Be Specific',
        description: 'Ask clear questions like "Where is Building A?" instead of just "building"',
        type: 'tip' as const,
      },
      {
        id: '2',
        title: 'Use Voice Input',
        description: 'Tap the microphone icon to ask questions hands-free',
        type: 'tip' as const,
      },
      {
        id: '3',
        title: 'Campus Locations',
        description: 'Find any building, office, or facility on campus',
        type: 'faq' as const,
        questions: [
          'Where is the library?',
          'How do I get to the registrar?',
          'Where is the cafeteria?',
        ],
      },
    ];
  });

  // Footer Contacts State
  const [footerContacts, setFooterContacts] = useState<FooterContacts>(() => {
    const saved = localStorage.getItem('admin_footer_contacts');
    return saved ? JSON.parse(saved) : {
      headerText: 'Need More Help?',
      descriptionText: 'If you can\'t find the information you\'re looking for, you can visit these offices:',
      location: 'Admin Building - Information Desk',
      itServices: 'IT Services - Technical Support',
      contactNumber: '(088) 813-5661',
      email: 'info@buksu.edu.ph',
    };
  });

  // Save to localStorage when data changes
  useEffect(() => {
    localStorage.setItem('admin_feedback', JSON.stringify(feedbackList));
  }, [feedbackList]);

  useEffect(() => {
    localStorage.setItem('admin_chatbot_entries', JSON.stringify(chatbotEntries));
  }, [chatbotEntries]);

  useEffect(() => {
    localStorage.setItem('admin_tips_faqs', JSON.stringify(tipsFAQs));
  }, [tipsFAQs]);

  useEffect(() => {
    localStorage.setItem('admin_footer_contacts', JSON.stringify(footerContacts));
  }, [footerContacts]);

  // Feedback handlers
  const handleUpdateFeedbackStatus = (id: string, status: 'read' | 'resolved') => {
    setFeedbackList((prev) =>
      prev.map((fb) => (fb.id === id ? { ...fb, status } : fb))
    );
  };

  // Chatbot entry handlers
  const handleAddChatbotEntry = (entry: Omit<ChatbotEntry, 'id' | 'lastUpdated'>) => {
    const newEntry: ChatbotEntry = {
      ...entry,
      id: Date.now().toString(),
      lastUpdated: new Date(),
    };
    setChatbotEntries((prev) => [...prev, newEntry]);
  };

  const handleEditChatbotEntry = (id: string, entry: Omit<ChatbotEntry, 'id' | 'lastUpdated'>) => {
    setChatbotEntries((prev) =>
      prev.map((e) =>
        e.id === id ? { ...e, ...entry, lastUpdated: new Date() } : e
      )
    );
  };

  const handleDeleteChatbotEntry = (id: string) => {
    setChatbotEntries((prev) => prev.filter((e) => e.id !== id));
  };

  // Tips & FAQs handlers
  const handleAddTipFAQ = (item: Omit<TipFAQ, 'id'>) => {
    const newItem: TipFAQ = {
      ...item,
      id: Date.now().toString(),
    };
    setTipsFAQs((prev) => [...prev, newItem]);
  };

  const handleEditTipFAQ = (id: string, item: Omit<TipFAQ, 'id'>) => {
    setTipsFAQs((prev) =>
      prev.map((i) => (i.id === id ? { ...i, ...item } : i))
    );
  };

  const handleDeleteTipFAQ = (id: string) => {
    setTipsFAQs((prev) => prev.filter((i) => i.id !== id));
  };

  // Footer contacts handler
  const handleSaveFooterContacts = (contacts: FooterContacts) => {
    setFooterContacts(contacts);
  };

  // Dashboard stats
  const stats = {
    totalFeedback: feedbackList.length,
    totalChatbotEntries: chatbotEntries.length,
    totalFAQs: tipsFAQs.length,
    lastUpdated: new Date(),
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardHome stats={stats} />;
      case 'feedback':
        return (
          <FeedbackViewer
            feedbackList={feedbackList}
            onUpdateStatus={handleUpdateFeedbackStatus}
          />
        );
      case 'chatbot-data':
        return (
          <ChatbotDataManager
            entries={chatbotEntries}
            onAdd={handleAddChatbotEntry}
            onEdit={handleEditChatbotEntry}
            onDelete={handleDeleteChatbotEntry}
          />
        );
      case 'tips-faqs':
        return (
          <TipsFAQsManager
            items={tipsFAQs}
            onAdd={handleAddTipFAQ}
            onEdit={handleEditTipFAQ}
            onDelete={handleDeleteTipFAQ}
          />
        );
      case 'footer-contacts':
        return (
          <FooterContactsEditor
            contacts={footerContacts}
            onSave={handleSaveFooterContacts}
          />
        );
      case 'settings':
        return (
          <AdminSettings
            darkMode={darkMode}
            onToggleDarkMode={() => setDarkMode(!darkMode)}
            adminEmail={adminEmail}
          />
        );
      default:
        return <DashboardHome stats={stats} />;
    }
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
        <AdminSidebar
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          onLogout={onLogout}
        />
        <main className="flex-1 overflow-y-auto">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
