import { useState } from 'react';
import { BorrowRecord } from '../../types/library';
import { mockBorrowRecords } from '../../data/mockData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { AlertCircle, Mail, Phone } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { toast } from 'sonner';

export function OverdueBooks() {
  const [borrowRecords] = useState(mockBorrowRecords);

  const overdueRecords = borrowRecords.filter(record => record.status === 'overdue');
  const totalFines = overdueRecords.reduce((sum, record) => sum + (record.fine || 0), 0);

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getDaysOverdue = (dueDate: Date) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = today.getTime() - due.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, diffDays);
  };

  const handleSendReminder = (record: BorrowRecord, type: 'email' | 'phone') => {
    const method = type === 'email' ? 'Email' : 'SMS';
    toast.success(`${method} reminder sent to ${record.memberName}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl">Overdue Books</h2>
        <p className="text-gray-600">Track and manage overdue book returns</p>
      </div>

      {/* Alert */}
      {overdueRecords.length > 0 && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Attention Required</AlertTitle>
          <AlertDescription>
            There are {overdueRecords.length} overdue book(s) with total fines of ${totalFines.toFixed(2)}
          </AlertDescription>
        </Alert>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Overdue Books</CardDescription>
            <CardTitle className="text-3xl text-red-600">{overdueRecords.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Total Fines</CardDescription>
            <CardTitle className="text-3xl text-orange-600">${totalFines.toFixed(2)}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Average Days Overdue</CardDescription>
            <CardTitle className="text-3xl">
              {overdueRecords.length > 0
                ? Math.round(
                    overdueRecords.reduce((sum, r) => sum + getDaysOverdue(r.dueDate), 0) /
                      overdueRecords.length
                  )
                : 0}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Overdue Table */}
      <Card>
        <CardHeader>
          <CardTitle>Overdue Returns</CardTitle>
          <CardDescription>Books that have passed their due date</CardDescription>
        </CardHeader>
        <CardContent>
          {overdueRecords.length === 0 ? (
            <div className="text-center py-12">
              <AlertCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <p className="text-gray-600">No overdue books! Everything is up to date.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Book Title</TableHead>
                    <TableHead>Member</TableHead>
                    <TableHead>Borrow Date</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Days Overdue</TableHead>
                    <TableHead>Fine</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {overdueRecords.map((record) => {
                    const daysOverdue = getDaysOverdue(record.dueDate);
                    return (
                      <TableRow key={record.id} className="bg-red-50">
                        <TableCell>
                          <div>
                            <p>{record.bookTitle}</p>
                            <p className="text-sm text-gray-600">{record.bookAuthor}</p>
                          </div>
                        </TableCell>
                        <TableCell>{record.memberName}</TableCell>
                        <TableCell>{formatDate(record.borrowDate)}</TableCell>
                        <TableCell className="text-red-600">
                          {formatDate(record.dueDate)}
                        </TableCell>
                        <TableCell>
                          <Badge variant="destructive">
                            {daysOverdue} {daysOverdue === 1 ? 'day' : 'days'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-orange-600">
                          ${(record.fine || 0).toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleSendReminder(record, 'email')}
                              title="Send Email Reminder"
                            >
                              <Mail className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleSendReminder(record, 'phone')}
                              title="Send SMS Reminder"
                            >
                              <Phone className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Overdue Details */}
      {overdueRecords.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Overdue Analysis</CardTitle>
            <CardDescription>Breakdown by severity</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                <div>
                  <p className="font-medium">1-7 Days Overdue</p>
                  <p className="text-sm text-gray-600">Recently overdue</p>
                </div>
                <Badge variant="outline" className="text-yellow-600 border-yellow-600">
                  {overdueRecords.filter(r => getDaysOverdue(r.dueDate) <= 7).length} books
                </Badge>
              </div>
              <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                <div>
                  <p className="font-medium">8-14 Days Overdue</p>
                  <p className="text-sm text-gray-600">Moderately overdue</p>
                </div>
                <Badge variant="outline" className="text-orange-600 border-orange-600">
                  {overdueRecords.filter(r => {
                    const days = getDaysOverdue(r.dueDate);
                    return days > 7 && days <= 14;
                  }).length} books
                </Badge>
              </div>
              <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                <div>
                  <p className="font-medium">15+ Days Overdue</p>
                  <p className="text-sm text-gray-600">Severely overdue</p>
                </div>
                <Badge variant="destructive">
                  {overdueRecords.filter(r => getDaysOverdue(r.dueDate) > 14).length} books
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
