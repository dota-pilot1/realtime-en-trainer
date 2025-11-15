import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { authApi, type LoginRequest, type LoginResponse } from '../api/authApi';

const STORAGE_KEYS = {
  ACCESS_TOKEN: '@auth:accessToken',
  USER_ID: '@auth:userId',
  USER_EMAIL: '@auth:userEmail',
  USER_NAME: '@auth:userName',
  USERNAME: '@auth:username',
  USER_ROLE: '@auth:userRole',
};

interface AuthState {
  isLoading: boolean;
  isInitialized: boolean;
  isAuthenticated: boolean;
  accessToken: string | null;
  userId: number | null;
  userEmail: string | null;
  userName: string | null;
  username: string | null;
  userRole: string | null;
}

interface AuthActions {
  login: (credentials: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  initializeAuth: () => Promise<void>;
  getAccessToken: () => string | null;
}

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>((set, get) => ({
  isLoading: false,
  isInitialized: false,
  isAuthenticated: false,
  accessToken: null,
  userId: null,
  userEmail: null,
  userName: null,
  username: null,
  userRole: null,

  initializeAuth: async () => {
    try {
      const [token, userId, userEmail, userName, username, userRole] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN),
        AsyncStorage.getItem(STORAGE_KEYS.USER_ID),
        AsyncStorage.getItem(STORAGE_KEYS.USER_EMAIL),
        AsyncStorage.getItem(STORAGE_KEYS.USER_NAME),
        AsyncStorage.getItem(STORAGE_KEYS.USERNAME),
        AsyncStorage.getItem(STORAGE_KEYS.USER_ROLE),
      ]);

      if (token && userId) {
        set({
          isAuthenticated: true,
          accessToken: token,
          userId: userId ? parseInt(userId, 10) : null,
          userEmail,
          userName,
          username,
          userRole,
          isInitialized: true,
        });
      } else {
        set({ isInitialized: true });
      }
    } catch (error) {
      console.error('Failed to initialize auth:', error);
      set({ isInitialized: true });
    }
  },

  login: async (credentials: LoginRequest) => {
    set({ isLoading: true });
    try {
      const response: LoginResponse = await authApi.login(credentials);
      
      // AsyncStorage에 저장
      await Promise.all([
        AsyncStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, response.accessToken),
        AsyncStorage.setItem(STORAGE_KEYS.USER_ID, response.memberId.toString()),
        AsyncStorage.setItem(STORAGE_KEYS.USER_EMAIL, response.email),
        AsyncStorage.setItem(STORAGE_KEYS.USER_NAME, response.name),
        AsyncStorage.setItem(STORAGE_KEYS.USERNAME, response.username),
        AsyncStorage.setItem(STORAGE_KEYS.USER_ROLE, response.role),
      ]);

      set({
        isLoading: false,
        isAuthenticated: true,
        accessToken: response.accessToken,
        userId: response.memberId,
        userEmail: response.email,
        userName: response.name,
        username: response.username,
        userRole: response.role,
      });
    } catch (error) {
      set({ isLoading: false, isAuthenticated: false });
      throw error;
    }
  },

  logout: async () => {
    try {
      await Promise.all([
        AsyncStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN),
        AsyncStorage.removeItem(STORAGE_KEYS.USER_ID),
        AsyncStorage.removeItem(STORAGE_KEYS.USER_EMAIL),
        AsyncStorage.removeItem(STORAGE_KEYS.USER_NAME),
        AsyncStorage.removeItem(STORAGE_KEYS.USERNAME),
        AsyncStorage.removeItem(STORAGE_KEYS.USER_ROLE),
      ]);

      set({
        isAuthenticated: false,
        accessToken: null,
        userId: null,
        userEmail: null,
        userName: null,
        username: null,
        userRole: null,
      });
    } catch (error) {
      console.error('Failed to logout:', error);
    }
  },

  getAccessToken: () => {
    return get().accessToken;
  },
}));

