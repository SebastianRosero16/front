export const env = {
  API_URL: import.meta.env.VITE_API_URL || 'http://localhost:8080',
  TOKEN_STORAGE_KEY: import.meta.env.VITE_TOKEN_STORAGE_KEY || 'agrigo_auth_token',
  ENV: import.meta.env.VITE_ENV || 'development',
} as const;
