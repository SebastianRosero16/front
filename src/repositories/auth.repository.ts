import { apiClient } from '@/config';
import { LoginPayload, LoginResponse, RegisterPayload, User } from '@/models';
import { AxiosResponse } from 'axios';

export class AuthRepository {
  private readonly basePath = '/api/auth';

  /**
   * Realiza el login con credenciales
   */
  async login(payload: LoginPayload): Promise<LoginResponse> {
    const response: AxiosResponse<LoginResponse> = await apiClient.post(
      `${this.basePath}/login`,
      payload
    );
    return response.data;
  }

  /**
   * Registra un nuevo usuario
   */
  async register(payload: RegisterPayload): Promise<LoginResponse> {
    const response: AxiosResponse<LoginResponse> = await apiClient.post(
      `${this.basePath}/register`,
      payload
    );
    return response.data;
  }

  /**
   * Obtiene el perfil del usuario autenticado
   */
  async getProfile(): Promise<User> {
    const response: AxiosResponse<User> = await apiClient.get(
      `${this.basePath}/profile`
    );
    return response.data;
  }

  /**
   * Cierra la sesión del usuario
   */
  async logout(): Promise<void> {
    await apiClient.post(`${this.basePath}/logout`);
  }

  /**
   * Verifica si el token es válido
   */
  async verifyToken(): Promise<boolean> {
    try {
      const response: AxiosResponse<{ valid: boolean }> = await apiClient.get(
        `${this.basePath}/verify`
      );
      return response.data.valid;
    } catch {
      return false;
    }
  }
}

export const authRepository = new AuthRepository();
