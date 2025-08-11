import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface AccessKey {
  id: string;
  name: string;
  key: string;
  createdAt: string;
  lastUsed?: string;
  isActive: boolean;
}

// Mock user database (in production, use a real database)
const users: User[] = [
  {
    id: '1',
    email: 'demo@example.com',
    name: 'Demo User',
    createdAt: '2024-01-01T00:00:00.000Z',
  },
];

const userCredentials: Record<string, string> = {
  'demo@example.com': '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password: "password123"
};

const accessKeys: Record<string, AccessKey[]> = {
  '1': [
    {
      id: '1',
      name: 'Production API Key',
      key: 'dk_live_1234567890abcdef',
      createdAt: '2024-01-01T00:00:00.000Z',
      lastUsed: '2024-01-15T10:30:00.000Z',
      isActive: true,
    },
    {
      id: '2',
      name: 'Development API Key',
      key: 'dk_test_abcdef1234567890',
      createdAt: '2024-01-05T00:00:00.000Z',
      lastUsed: '2024-01-14T14:20:00.000Z',
      isActive: true,
    },
  ],
};

export async function authenticateUser(email: string, password: string): Promise<User | null> {
  const hashedPassword = userCredentials[email];
  if (!hashedPassword) return null;

  const isValid = await bcrypt.compare(password, hashedPassword);
  if (!isValid) return null;

  const user = users.find(u => u.email === email);
  return user || null;
}

export function generateToken(user: User): string {
  return jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): { userId: string; email: string } | null {
  try {
    return jwt.verify(token, JWT_SECRET) as { userId: string; email: string };
  } catch {
    return null;
  }
}

export function getUserById(id: string): User | null {
  return users.find(u => u.id === id) || null;
}

export function getUserAccessKeys(userId: string): AccessKey[] {
  return accessKeys[userId] || [];
}

export function generateAccessKey(userId: string, name: string): AccessKey {
  const key = `dk_${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
  const newKey: AccessKey = {
    id: Math.random().toString(36).substring(2, 15),
    name,
    key,
    createdAt: new Date().toISOString(),
    isActive: true,
  };

  if (!accessKeys[userId]) {
    accessKeys[userId] = [];
  }
  accessKeys[userId].push(newKey);

  return newKey;
}

export function deleteAccessKey(userId: string, keyId: string): boolean {
  if (!accessKeys[userId]) return false;

  const index = accessKeys[userId].findIndex(k => k.id === keyId);
  if (index === -1) return false;

  accessKeys[userId].splice(index, 1);
  return true;
}
