export interface User {
  id: string;
  email: string;
  name: string;
  password?: string;
}

// LocalStorage-based persistent storage
const USERS_KEY = 'portfolio_users';
const PORTFOLIOS_KEY = 'portfolio_data';

function getUsers(): User[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(USERS_KEY);
  return stored ? JSON.parse(stored) : [];
}

function saveUsers(users: User[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getPortfolios(): Record<string, any> {
  if (typeof window === 'undefined') return {};
  const stored = localStorage.getItem(PORTFOLIOS_KEY);
  return stored ? JSON.parse(stored) : {};
}

function savePortfolios(portfolios: Record<string, any>): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(PORTFOLIOS_KEY, JSON.stringify(portfolios));
}

export async function createUser(email: string, password: string, name: string): Promise<User> {
  const users = getUsers();
  
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    throw new Error('User already exists with this email');
  }
  
  const user: User = {
    id: Date.now().toString(),
    email,
    name,
    password,
  };
  
  users.push(user);
  saveUsers(users);
  
  return { ...user, password: undefined };
}

export async function findUser(email: string, password: string): Promise<User | null> {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  return user ? { ...user, password: undefined } : null;
}

export function savePortfolio(userId: string, data: any): void {
  const portfolios = getPortfolios();
  portfolios[userId] = data;
  savePortfolios(portfolios);
}

export function getPortfolio(userId: string): any {
  const portfolios = getPortfolios();
  return portfolios[userId] || null;
}