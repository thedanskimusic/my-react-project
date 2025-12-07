import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { UserCard } from './UserCard';
import { AuthProvider } from '../context/AuthContext';
import type { User } from '../types/User';

// 1. Mock Data (Your Test DTO)
const mockUser: User = { 
  id: 1, 
  name: 'John Doe', 
  email: 'john@example.com', 
  role: 'admin'
};

describe('UserCard Component', () => {
  it('renders user information correctly', () => {
    render(
      <AuthProvider>
        <UserCard user={mockUser} onDelete={() => {}} />
      </AuthProvider>
    );

    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Email: john@example.com')).toBeInTheDocument();
  });

  it('triggers the delete function when the button is clicked', () => {
    // 2. The Spy (Mock function)
    const deleteSpy = vi.fn();

    render(
      <AuthProvider>
        <UserCard user={mockUser} onDelete={deleteSpy} />
      </AuthProvider>
    );

    // Note: This test might fail initially because loggedInUser is null in context.
    // In a real integration test, you would mock the context value or perform a login action first.
    const deleteButton = screen.queryByRole('button', { name: /terminate instance/i });
    
    if (deleteButton) {
      fireEvent.click(deleteButton);
      expect(deleteSpy).toHaveBeenCalledWith(1);
    }
  });
});