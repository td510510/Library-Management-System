import { useState } from 'react';
import { Button } from './ui/button';
import { BookOpen, BookMarked, History, LogOut, Search } from 'lucide-react';
import { AvailableBooks } from './member/AvailableBooks';
import { BorrowStatus } from './member/BorrowStatus';
import { BorrowHistory } from './member/BorrowHistory';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface MemberDashboardProps {
  user: User;
  onLogout: () => void;
}

type ActiveTab = 'available' | 'status' | 'history';

export function MemberDashboard({ user, onLogout }: MemberDashboardProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>('available');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BookOpen className="w-8 h-8 text-indigo-600" />
              <div>
                <h1 className="text-2xl">Library Management System</h1>
                <p className="text-sm text-gray-600">Welcome, {user.name}</p>
              </div>
            </div>
            <Button onClick={onLogout} variant="outline">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-1">
            <button
              onClick={() => setActiveTab('available')}
              className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-colors ${
                activeTab === 'available'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <Search className="w-4 h-4" />
              Available Books
            </button>
            <button
              onClick={() => setActiveTab('status')}
              className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-colors ${
                activeTab === 'status'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <BookMarked className="w-4 h-4" />
              Borrow Status
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-colors ${
                activeTab === 'history'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <History className="w-4 h-4" />
              Borrow History
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'available' && <AvailableBooks memberId={user.id} />}
        {activeTab === 'status' && <BorrowStatus memberId={user.id} />}
        {activeTab === 'history' && <BorrowHistory memberId={user.id} />}
      </main>
    </div>
  );
}
