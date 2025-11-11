import { authRepository } from '@/repositories';
import { LoginPayload, LoginResponse, RegisterPayload, User } from '@/models';
import { env } from '@/config';

export class AuthService {
  /**
   * Realiza el login y guarda el token en localStorage
   */
  async login(payload: LoginPayload): Promise<LoginResponse> {
    const response = await authRepository.login(payload);
    
    if (response.token) {
      this.setToken(response.token);
    }
    
    return response;
  }

  /**
   * Registra un nuevo usuario
   */
  async register(payload: RegisterPayload): Promise<LoginResponse> {
    const response = await authRepository.register(payload);
    
    if (response.token) {
      this.setToken(response.token);
    }
    
    return response;
  }

  /**
   * Obtiene el perfil del usuario autenticado
   */
  async getProfile(): Promise<User> {
    return await authRepository.getProfile();
  }

  /**
   * Cierra la sesión del usuario
   */
  async logout(): Promise<void> {
    try {
      await authRepository.logout();
    } finally {
      this.removeToken();
    }
  }

  /**
   * Verifica si el token es válido
   */
  async verifyToken(): Promise<boolean> {
    const token = this.getToken();
    if (!token) return false;
    
    return await authRepository.verifyToken();
  }

  /**
   * Obtiene el token del localStorage
   */
  getToken(): string | null {
    return localStorage.getItem(env.TOKEN_STORAGE_KEY);
  }

  /**
   * Guarda el token en localStorage
   */
  setToken(token: string): void {
    localStorage.setItem(env.TOKEN_STORAGE_KEY, token);
  }

  /**
   * Elimina el token del localStorage
   */
  removeToken(): void {
    localStorage.removeItem(env.TOKEN_STORAGE_KEY);
  }

  /**
   * Verifica si el usuario está autenticado
   */
  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}

export const authService = new AuthService();
