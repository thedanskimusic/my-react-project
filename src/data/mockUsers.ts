import type { User } from '../types/User';

export const MOCK_USERS: User[] = [
  { id: 101, name: 'Alice Johnson', email: 'alice@example.com', role: 'admin' },
  { id: 102, name: 'Bob Smith', email: 'bob@example.com', role: 'user' },
  { id: 103, name: 'Charlie Brown', email: 'charlie@example.com', role: 'guest' },
];