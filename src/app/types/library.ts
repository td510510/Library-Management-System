export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  totalCopies: number;
  availableCopies: number;
  publishedYear: number;
  coverImage?: string;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  membershipDate: Date;
  status: 'active' | 'suspended';
}

export interface BorrowRecord {
  id: string;
  bookId: string;
  bookTitle: string;
  bookAuthor: string;
  memberId: string;
  memberName: string;
  borrowDate: Date;
  dueDate: Date;
  returnDate?: Date;
  status: 'borrowed' | 'returned' | 'overdue';
  fine?: number;
}

export interface Admin {
  id: string;
  name: string;
  email: string;
  createdDate: Date;
}
