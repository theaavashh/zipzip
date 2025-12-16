import axios from 'axios';

export const authenticateAdmin = async (email: string, password: string): Promise<{ ok: boolean, token?: string }> => {
  try {
    const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api';
    const api = axios.create({ baseURL, timeout: 8000, headers: { 'Content-Type': 'application/json' } });
    const res = await api.post('/auth/admin/login', { email, password });
    return { ok: true, token: res.data?.token };
  } catch (err) {
    return { ok: false };
  }
};

export const setAdminToken = (token: string): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('adminToken', token);
  }
};

export const getAdminToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('adminToken');
  }
  return null;
};

export const removeAdminToken = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('adminToken');
  }
};

export const isAuthenticated = (): boolean => {
  const token = getAdminToken();
  return !!token;
};

export const logout = (): void => {
  removeAdminToken();
  if (typeof window !== 'undefined') {
    window.location.href = '/login';
  }
};
