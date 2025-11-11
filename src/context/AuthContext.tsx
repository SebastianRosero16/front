import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { AuthContextType, User, LoginPayload, RegisterPayload } from '@/models';
import { authService } from '@/services';

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Inicializar el estado de autenticación al cargar
  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      const storedToken = authService.getToken();
      
      if (storedToken) {
        setToken(storedToken);
        
        // Verificar token y obtener perfil del usuario
        const isValid = await authService.verifyToken();
        
        if (isValid) {
          const userProfile = await authService.getProfile();
          setUser(userProfile);
        } else {
          // Token inválido, limpiar
          authService.removeToken();
          setToken(null);
        }
      }
    } catch (error) {
      console.error('Error al inicializar autenticación:', error);
      authService.removeToken();
      setToken(null);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (payload: LoginPayload): Promise<void> => {
    try {
      const response = await authService.login(payload);
      setToken(response.token);
      setUser(response.user);
    } catch (error) {
      console.error('Error en login:', error);
      throw error;
    }
  };

  const register = async (payload: RegisterPayload): Promise<void> => {
    try {
      const response = await authService.register(payload);
      setToken(response.token);
      setUser(response.user);
    } catch (error) {
      console.error('Error en registro:', error);
      throw error;
    }
  };

  const logout = (): void => {
    authService.logout();
    setToken(null);
    setUser(null);
  };

  const refreshUser = async (): Promise<void> => {
    try {
      const userProfile = await authService.getProfile();
      setUser(userProfile);
    } catch (error) {
      console.error('Error al actualizar perfil:', error);
      throw error;
    }
  };

  const value: AuthContextType = {
    user,
    token,
    isAuthenticated: !!token && !!user,
    isLoading,
    login,
    register,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
