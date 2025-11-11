import { useContext } from 'react';
import { AuthContext } from '@/context';
import { AuthContextType } from '@/models';

/**
 * Hook personalizado para acceder al contexto de autenticación
 * @throws {Error} Si se usa fuera del AuthProvider
 */
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }

  return context;
};
