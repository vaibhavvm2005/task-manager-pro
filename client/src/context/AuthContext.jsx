import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('task_pro_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem('task_pro_token') || null;
  });

  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (email, password) => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const resData = await response.json();
      if (!response.ok) throw new Error(resData.message || 'Login failed');

      setUser(resData.data);
      setToken(resData.data.token);
      localStorage.setItem('task_pro_user', JSON.stringify(resData.data));
      localStorage.setItem('task_pro_token', resData.data.token);
      toast.success(`Welcome back, ${resData.data.name}!`);
      return true;
    } catch (err) {
      toast.error(err.message);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback(async (name, email, password) => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const resData = await response.json();
      if (!response.ok) throw new Error(resData.message || 'Registration failed');

      setUser(resData.data);
      setToken(resData.data.token);
      localStorage.setItem('task_pro_user', JSON.stringify(resData.data));
      localStorage.setItem('task_pro_token', resData.data.token);
      toast.success('Account created successfully!');
      return true;
    } catch (err) {
      toast.error(err.message);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('task_pro_user');
    localStorage.removeItem('task_pro_token');
    toast.success('Logged out successfully');
  }, []);

  // Demo Login fallback helper
  const demoLogin = useCallback(() => {
    const demoUser = {
      _id: 'demo_user_123',
      name: 'Alex Rivera',
      email: 'alex.rivera@linear.app',
      role: 'Staff Engineer',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      currentWorkspace: {
        _id: 'demo_ws_1',
        name: 'Linear Platform',
        slug: 'linear-platform',
        icon: '⚡',
      },
    };
    setUser(demoUser);
    setToken('demo_jwt_token_abc123');
    localStorage.setItem('task_pro_user', JSON.stringify(demoUser));
    localStorage.setItem('task_pro_token', 'demo_jwt_token_abc123');
    toast.success('Signed in as Demo User');
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(user),
        isLoading,
        login,
        register,
        logout,
        demoLogin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
