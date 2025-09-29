
interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  role: 'admin' | 'customer';
  createdAt: Date;
}

const users: User[] = [
  {
    id: "1",
    email: "admin@example.com",
    password: "admin123",
    name: "Admin User",
    role: "admin",
    createdAt: new Date(),
  }
];

export function findUserByEmail(email: string): User | null {
  return users.find(user => user.email === email) || null;
}

export function createUser(email: string, password: string, name: string): User {
  const user: User = {
    id: (users.length + 1).toString(),
    email,
    password,
    name: name || email.split('@')[0],
    role: "customer",
    createdAt: new Date(),
  };
  users.push(user);
  return user;
}

export function validatePassword(user: User, password: string): boolean {
  return user.password === password;
}

export function getUsers(): User[] {
  return users;
}

export function updateUserRole(userId: string, newRole: 'admin' | 'customer'): User | null {
  const user = users.find(u => u.id === userId);
  if (user) {
    user.role = newRole;
    return user;
  }
  return null;
}

export function getUserRole(email: string): 'admin' | 'customer' {
  const user = findUserByEmail(email);
  return user?.role || 'customer';
}
