import { useState } from 'react';
import { BorrowRecord } from '../../types/library';
import { mockBorrowRecords, mockBooks } from '../../data/mockData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { AlertCircle, BookMarked, Calendar } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { toast } from 'sonner';

interface BorrowStatusProps {
  memberId: string;
}

export function BorrowStatus({ memberId }: BorrowStatusProps) {
  const [borrowRecords, setBorrowRecords] = useState(mockBorrowRecords);
  const [books, setBooks] = useState(mockBooks);

  const activeBorrows = borrowRecords.filter(
    (record) => record.memberId === memberId && record.status !== 'returned'
  );

  const overdueBorrows = activeBorrows.filter((record) => record.status === 'overdue');
  const totalFines = activeBorrows.reduce((sum, record) => sum + (record.fine || 0), 0);

  const handleReturn = (record: BorrowRecord) => {
    // Update borrow record
    setBorrowRecords(borrowRecords.map(r =>
      r.id === record.id
        ? { ...r, status: 'returned' as const, returnDate: new Date() }
        : r
    ));

    // Update book availability
    setBooks(books.map(b =>
      b.id === record.bookId
        ? { ...b, availableCopies: b.availableCopies + 1 }
        : b
    ));

    toast.success(`Successfully returned "${record.bookTitle}"`);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getDaysRemaining = (dueDate: Date) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Currently Borrowed</CardDescription>
            <CardTitle className="text-3xl">{activeBorrows.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Overdue Books</CardDescription>
            <CardTitle className="text-3xl text-red-600">{overdueBorrows.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Total Fines</CardDescription>
            <CardTitle className="text-3xl text-orange-600">${totalFines.toFixed(2)}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Overdue Alert */}
      {overdueBorrows.length > 0 && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Overdue Books</AlertTitle>
          <AlertDescription>
            You have {overdueBorrows.length} overdue book(s). Please return them as soon as possible to avoid additional fines.
          </AlertDescription>
        </Alert>
      )}

      {/* Active Borrows */}
      <div>
        <h2 className="text-xl mb-4">Currently Borrowed Books</h2>
        {activeBorrows.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <BookMarked className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">You don't have any borrowed books</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {activeBorrows.map((record) => {
              const daysRemaining = getDaysRemaining(record.dueDate);
              const isOverdue = record.status === 'overdue';

              return (
                <Card key={record.id}>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-start gap-3">
                          <BookMarked className="w-5 h-5 text-indigo-600 mt-1 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold mb-1">{record.bookTitle}</h3>
                            <p className="text-sm text-gray-600 mb-3">by {record.bookAuthor}</p>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                              <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-gray-400" />
                                <span className="text-gray-600">Borrowed:</span>
                                <span>{formatDate(record.borrowDate)}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-gray-400" />
                                <span className="text-gray-600">Due:</span>
                                <span className={isOverdue ? 'text-red-600' : ''}>
                                  {formatDate(record.dueDate)}
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center gap-3 mt-3">
                              <Badge variant={isOverdue ? 'destructive' : 'default'}>
                                {isOverdue
                                  ? `Overdue (${Math.abs(daysRemaining)} days)`
                                  : daysRemaining > 0
                                  ? `${daysRemaining} days remaining`
                                  : 'Due today'}
                              </Badge>
                              {record.fine && record.fine > 0 && (
                                <Badge variant="outline" className="text-orange-600 border-orange-600">
                                  Fine: ${record.fine.toFixed(2)}
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                      <Button
                        onClick={() => handleReturn(record)}
                        variant={isOverdue ? 'destructive' : 'default'}
                        className="md:ml-4"
                      >
                        Return Book
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
