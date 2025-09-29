import fs from 'fs';
import path from 'path';

interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  role: 'admin' | 'customer';
  createdAt: string;
}

const USERS_FILE = path.join(process.cwd(), 'data', 'users.json');

function ensureDataDirectory() {
  const dataDir = path.dirname(USERS_FILE);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

export function loadUsers(): User[] {
  try {
    ensureDataDirectory();
    if (!fs.existsSync(USERS_FILE)) {
      const initialUsers: User[] = [
        {
          id: "1",
          email: "admin@example.com",
          password: "admin123",
          name: "Admin User",
          role: "admin",
          createdAt: new Date().toISOString(),
        }
      ];
      saveUsers(initialUsers);
      return initialUsers;
    }
    
    const data = fs.readFileSync(USERS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading users:', error);
    return [];
  }
}

export function saveUsers(users: User[]): void {
  try {
    ensureDataDirectory();
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  } catch (error) {
    console.error('Error saving users:', error);
  }
}

export function getAllUsers() {
  const users = loadUsers();
  return users.map(user => ({
    ...user,
    createdAt: new Date(user.createdAt)
  }));
}

export function createUserWithStorage(email: string, password: string, name: string) {
  const users = loadUsers();
  const newUser = {
    id: (users.length + 1).toString(),
    email,
    password,
    name: name || email.split('@')[0],
    role: "customer" as const,
    createdAt: new Date().toISOString(),
  };
  
  users.push(newUser);
  saveUsers(users);
  
  return {
    ...newUser,
    createdAt: new Date(newUser.createdAt)
  };
}

export function findUserByEmailWithStorage(email: string) {
  const users = loadUsers();
  const user = users.find(u => u.email === email);
  return user ? {
    ...user,
    createdAt: new Date(user.createdAt)
  } : null;
}

export function updateUserRoleWithStorage(userId: string, newRole: 'admin' | 'customer') {
  const users = loadUsers();
  const userIndex = users.findIndex(u => u.id === userId);
  
  if (userIndex !== -1) {
    users[userIndex].role = newRole;
    saveUsers(users);
    return {
      ...users[userIndex],
      createdAt: new Date(users[userIndex].createdAt)
    };
  }
  
  return null;
}
