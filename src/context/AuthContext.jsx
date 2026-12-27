import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { INITIAL_DEMO_USERS } from '../data/seedOrders';
import { STORAGE_KEYS, readStorage, writeStorage, removeStorage } from '../utils/storage';
import { generateId } from '../utils/format';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.USERS, null);
    if (Array.isArray(saved) && saved.length > 0) {
      // Ensure admin account always exists in demo storage
      const hasAdmin = saved.some((u) => u.role === 'admin');
      return hasAdmin ? saved : [INITIAL_DEMO_USERS[0], ...saved];
    }
    return INITIAL_DEMO_USERS;
  });

  const [currentUser, setCurrentUser] = useState(() =>
    readStorage(STORAGE_KEYS.CURRENT_USER, null)
  );

  useEffect(() => {
    writeStorage(STORAGE_KEYS.USERS, users);
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      writeStorage(STORAGE_KEYS.CURRENT_USER, currentUser);
    } else {
      removeStorage(STORAGE_KEYS.CURRENT_USER);
    }
  }, [currentUser]);

  const registerCustomer = useCallback(
    ({ fullName, email, phone, password }) => {
      const normalizedEmail = email.trim().toLowerCase();
      const normalizedPhone = phone.replace(/[\s\-()]/g, '');

      const duplicate = users.find(
        (u) =>
          u.role === 'customer' &&
          (u.email?.toLowerCase() === normalizedEmail ||
            u.phone?.replace(/[\s\-()]/g, '') === normalizedPhone)
      );
      if (duplicate) {
        return {
          ok: false,
          error: 'An account with this email or phone number already exists.',
        };
      }

      const newUser = {
        id: generateId('cust'),
        fullName: fullName.trim(),
        email: normalizedEmail,
        phone: phone.trim(),
        password,
        role: 'customer',
        city: 'Mogadishu',
        createdAt: new Date().toISOString(),
      };

      setUsers((prev) => [...prev, newUser]);
      const registeredUser = { ...newUser };
      delete registeredUser.password;
      // Do not auto-authenticate; redirect customer to Login page to sign in explicitly
      return { ok: true, user: registeredUser };
    },
    [users]
  );

  const loginCustomer = useCallback(
    ({ identifier, password }) => {
      const query = identifier.trim().toLowerCase();
      const cleanedPhone = identifier.replace(/[\s\-()]/g, '');

      const matched = users.find(
        (u) =>
          u.role === 'customer' &&
          (u.email?.toLowerCase() === query ||
            u.phone?.replace(/[\s\-()]/g, '') === cleanedPhone) &&
          u.password === password
      );

      if (!matched) {
        return {
          ok: false,
          error: 'Invalid email/phone number or password. Please try again.',
        };
      }

      const sessionUser = { ...matched };
      delete sessionUser.password;
      setCurrentUser(sessionUser);
      return { ok: true, user: sessionUser };
    },
    [users]
  );

  const loginAdmin = useCallback(
    ({ username, password }) => {
      const matched = users.find(
        (u) =>
          u.role === 'admin' &&
          (u.username?.toLowerCase() === username.trim().toLowerCase() ||
            u.email?.toLowerCase() === username.trim().toLowerCase()) &&
          u.password === password
      );

      if (!matched) {
        return {
          ok: false,
          error: 'Invalid administrator username or password.',
        };
      }

      const sessionUser = { ...matched };
      delete sessionUser.password;
      setCurrentUser(sessionUser);
      return { ok: true, user: sessionUser };
    },
    [users]
  );

  const updateProfile = useCallback(
    (updates) => {
      if (!currentUser) return { ok: false, error: 'Not authenticated.' };
      setUsers((prev) =>
        prev.map((u) => (u.id === currentUser.id ? { ...u, ...updates } : u))
      );
      setCurrentUser((prev) => ({ ...prev, ...updates }));
      return { ok: true };
    },
    [currentUser]
  );

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const value = {
    users,
    customers: users.filter((u) => u.role === 'customer'),
    currentUser,
    isAuthenticated: Boolean(currentUser),
    isCustomer: currentUser?.role === 'customer',
    isAdmin: currentUser?.role === 'admin',
    registerCustomer,
    loginCustomer,
    loginAdmin,
    updateProfile,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
