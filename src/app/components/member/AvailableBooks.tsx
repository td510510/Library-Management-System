import { useState } from 'react';
import { Book } from '../../types/library';
import { mockBooks, mockBorrowRecords } from '../../data/mockData';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Search, BookOpen } from 'lucide-react';
import { toast } from 'sonner';

interface AvailableBooksProps {
  memberId: string;
}

export function AvailableBooks({ memberId }: AvailableBooksProps) {
  const [books, setBooks] = useState<Book[]>(mockBooks);
  const [searchQuery, setSearchQuery] = useState('');
  const [borrowRecords, setBorrowRecords] = useState(mockBorrowRecords);

  const filteredBooks = books.filter((book) => {
    const query = searchQuery.toLowerCase();
    return (
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query) ||
      book.isbn.toLowerCase().includes(query) ||
      book.category.toLowerCase().includes(query)
    );
  });

  const handleBorrow = (book: Book) => {
    if (book.availableCopies === 0) {
      toast.error('No copies available');
      return;
    }

    // Update book availability
    setBooks(books.map(b => 
      b.id === book.id 
        ? { ...b, availableCopies: b.availableCopies - 1 }
        : b
    ));

    // Create new borrow record
    const borrowDate = new Date();
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14); // 14 days borrow period

    const newRecord = {
      id: `borrow-${Date.now()}`,
      bookId: book.id,
      bookTitle: book.title,
      bookAuthor: book.author,
      memberId: memberId,
      memberName: 'John Doe',
      borrowDate,
      dueDate,
      status: 'borrowed' as const,
    };

    setBorrowRecords([...borrowRecords, newRecord]);
    toast.success(`Successfully borrowed "${book.title}"`);
  };

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <Card>
        <CardHeader>
          <CardTitle>Search Books</CardTitle>
          <CardDescription>Find books by title, author, ISBN, or category</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search books..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Books Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBooks.map((book) => (
          <Card key={book.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <CardTitle className="line-clamp-2">{book.title}</CardTitle>
                  <CardDescription className="mt-1">by {book.author}</CardDescription>
                </div>
                <BookOpen className="w-8 h-8 text-indigo-600 flex-shrink-0" />
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <div className="space-y-2 text-sm flex-1">
                <div className="flex justify-between">
                  <span className="text-gray-600">ISBN:</span>
                  <span>{book.isbn}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Category:</span>
                  <Badge variant="outline">{book.category}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Published:</span>
                  <span>{book.publishedYear}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Available:</span>
                  <Badge 
                    variant={book.availableCopies > 0 ? "default" : "secondary"}
                  >
                    {book.availableCopies} / {book.totalCopies}
                  </Badge>
                </div>
              </div>
              <Button
                onClick={() => handleBorrow(book)}
                disabled={book.availableCopies === 0}
                className="w-full mt-4"
              >
                {book.availableCopies > 0 ? 'Borrow Book' : 'Not Available'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No books found matching your search</p>
        </div>
      )}
    </div>
  );
}
