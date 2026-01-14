import { createContext, useContext } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  useLoginMutation,
  useLogoutMutation,
  useVerifyTokenQuery,
} from '../services/authApi';
import {
  updateUserProfile,
  selectUser,
  selectIsAuthenticated,
  selectAuthLoading,
  selectAuthError,
} from '../store/slices/authSlice';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const loading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);

  // RTK Query hooks
  const [loginMutation] = useLoginMutation();
  const [logoutMutation] = useLogoutMutation();

  // Verify token on app load if user is authenticated
  useVerifyTokenQuery(undefined, {
    skip: !isAuthenticated,
  });

  const login = async (username, password) => {
    try {
      const result = await loginMutation({ username, password }).unwrap();
      return result.user;
    } catch (error) {
      throw new Error(error.message || 'Login failed');
    }
  };

  const register = async (name, email, password) => {
    // Mock registration - you can implement a real API endpoint later
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (name && email && password) {
          const mockUser = {
            id: Date.now(),
            name: name,
            email: email,
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0066ff&color=fff`,
            role: 'User',
          };
          // You would normally dispatch a register action here
          resolve(mockUser);
        } else {
          reject(new Error('Invalid registration data'));
        }
      }, 1000);
    });
  };

  const logout = async () => {
    try {
      await logoutMutation().unwrap();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const updateProfile = (updates) => {
    dispatch(updateUserProfile(updates));
  };

  const value = {
    user,
    loading,
    error,
    isAuthenticated,
    login,
    register,
    logout,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
