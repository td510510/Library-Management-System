import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { mockBooks, mockMembers, mockBorrowRecords } from '../../data/mockData';
import { BookOpen, Users, BookMarked, AlertCircle, TrendingUp, DollarSign } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

export function DashboardOverview() {
  const [books] = useState(mockBooks);
  const [members] = useState(mockMembers);
  const [borrowRecords] = useState(mockBorrowRecords);

  // Calculate statistics
  const totalBooks = books.reduce((sum, book) => sum + book.totalCopies, 0);
  const availableBooks = books.reduce((sum, book) => sum + book.availableCopies, 0);
  const borrowedBooks = totalBooks - availableBooks;
  const activeMembers = members.filter(m => m.status === 'active').length;
  const overdueBooks = borrowRecords.filter(r => r.status === 'overdue').length;
  const totalFines = borrowRecords.reduce((sum, record) => sum + (record.fine || 0), 0);

  // Books by category
  const categoryData = books.reduce((acc, book) => {
    const existing = acc.find(item => item.category === book.category);
    if (existing) {
      existing.count += book.totalCopies;
    } else {
      acc.push({ category: book.category, count: book.totalCopies });
    }
    return acc;
  }, [] as { category: string; count: number }[]);

  // Borrow trends (mock monthly data)
  const borrowTrendData = [
    { month: 'Aug', borrows: 45, returns: 42 },
    { month: 'Sep', borrows: 52, returns: 48 },
    { month: 'Oct', borrows: 61, returns: 55 },
    { month: 'Nov', borrows: 58, returns: 52 },
    { month: 'Dec', borrows: 67, returns: 60 },
    { month: 'Jan', borrows: 54, returns: 51 },
  ];

  // Member status
  const memberStatusData = [
    { name: 'Active', value: members.filter(m => m.status === 'active').length },
    { name: 'Suspended', value: members.filter(m => m.status === 'suspended').length },
  ];

  const COLORS = ['#4f46e5', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Total Books
            </CardDescription>
            <CardTitle className="text-3xl">{totalBooks}</CardTitle>
          </CardHeader>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <BookMarked className="w-4 h-4" />
              Available
            </CardDescription>
            <CardTitle className="text-3xl text-green-600">{availableBooks}</CardTitle>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <BookMarked className="w-4 h-4" />
              Borrowed
            </CardDescription>
            <CardTitle className="text-3xl text-blue-600">{borrowedBooks}</CardTitle>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Active Members
            </CardDescription>
            <CardTitle className="text-3xl">{activeMembers}</CardTitle>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              Overdue
            </CardDescription>
            <CardTitle className="text-3xl text-red-600">{overdueBooks}</CardTitle>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Total Fines
            </CardDescription>
            <CardTitle className="text-3xl text-orange-600">${totalFines.toFixed(2)}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Books by Category */}
        <Card>
          <CardHeader>
            <CardTitle>Books by Category</CardTitle>
            <CardDescription>Distribution of books across categories</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" angle={-45} textAnchor="end" height={100} fontSize={12} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#4f46e5" name="Total Books" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Member Status */}
        <Card>
          <CardHeader>
            <CardTitle>Member Status Distribution</CardTitle>
            <CardDescription>Active vs Suspended members</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={memberStatusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {memberStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 gap-6">
        {/* Borrow Trends */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Borrow & Return Trends
            </CardTitle>
            <CardDescription>Monthly borrow and return statistics</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={borrowTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="borrows" stroke="#4f46e5" strokeWidth={2} name="Books Borrowed" />
                <Line type="monotone" dataKey="returns" stroke="#10b981" strokeWidth={2} name="Books Returned" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Borrow Activity</CardTitle>
          <CardDescription>Latest borrow transactions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {borrowRecords.slice(0, 5).map((record) => (
              <div key={record.id} className="flex items-center justify-between py-3 border-b last:border-0">
                <div className="flex-1">
                  <p className="font-medium">{record.bookTitle}</p>
                  <p className="text-sm text-gray-600">by {record.bookAuthor}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm">{record.memberName}</p>
                  <p className="text-sm text-gray-600">
                    {new Date(record.borrowDate).toLocaleDateString()}
                  </p>
                </div>
                <div className="ml-4">
                  <span className={`px-2 py-1 rounded text-xs ${
                    record.status === 'overdue' ? 'bg-red-100 text-red-700' :
                    record.status === 'returned' ? 'bg-green-100 text-green-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
