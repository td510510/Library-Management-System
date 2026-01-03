import { useState } from 'react';
import { BorrowRecord } from '../../types/library';
import { mockBorrowRecords } from '../../data/mockData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { History } from 'lucide-react';

interface BorrowHistoryProps {
  memberId: string;
}

export function BorrowHistory({ memberId }: BorrowHistoryProps) {
  const [borrowRecords] = useState(mockBorrowRecords);

  const memberHistory = borrowRecords.filter(
    (record) => record.memberId === memberId
  );

  const completedBorrows = memberHistory.filter((record) => record.status === 'returned');
  const totalFinesPaid = completedBorrows.reduce((sum, record) => sum + (record.fine || 0), 0);

  const formatDate = (date?: Date) => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Total Books Borrowed</CardDescription>
            <CardTitle className="text-3xl">{memberHistory.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Books Returned</CardDescription>
            <CardTitle className="text-3xl text-green-600">{completedBorrows.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Total Fines Paid</CardDescription>
            <CardTitle className="text-3xl text-orange-600">${totalFinesPaid.toFixed(2)}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* History Table */}
      <Card>
        <CardHeader>
          <CardTitle>Borrow History</CardTitle>
          <CardDescription>Complete history of all your borrowed books</CardDescription>
        </CardHeader>
        <CardContent>
          {memberHistory.length === 0 ? (
            <div className="text-center py-12">
              <History className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No borrow history available</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Book Title</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead>Borrow Date</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Return Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Fine</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {memberHistory.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell>{record.bookTitle}</TableCell>
                      <TableCell className="text-gray-600">{record.bookAuthor}</TableCell>
                      <TableCell>{formatDate(record.borrowDate)}</TableCell>
                      <TableCell>{formatDate(record.dueDate)}</TableCell>
                      <TableCell>{formatDate(record.returnDate)}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            record.status === 'returned'
                              ? 'outline'
                              : record.status === 'overdue'
                              ? 'destructive'
                              : 'default'
                          }
                        >
                          {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {record.fine && record.fine > 0 ? (
                          <span className="text-orange-600">${record.fine.toFixed(2)}</span>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
