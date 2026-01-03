import { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { MemberDashboard } from './components/MemberDashboard';
import { AdminDashboard } from './components/AdminDashboard';

type UserRole = 'member' | 'admin' | null;

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const handleLogin = (email: string, password: string, role: UserRole) => {
    // Mock login logic
    const mockUser: User = {
      id: role === 'admin' ? 'admin-1' : 'member-1',
      name: role === 'admin' ? 'Admin User' : 'John Doe',
      email: email,
      role: role!
    };
    setCurrentUser(mockUser);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (currentUser.role === 'admin') {
    return <AdminDashboard user={currentUser} onLogout={handleLogout} />;
  }

  return <MemberDashboard user={currentUser} onLogout={handleLogout} />;
}
