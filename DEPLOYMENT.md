# Agrigo Frontend - Guía de Despliegue en Vercel

## Pasos rápidos

1. **Instalar Vercel CLI (opcional)**
```bash
npm install -g vercel
```

2. **Login en Vercel**
```bash
vercel login
```

3. **Desplegar**
```bash
vercel
```

Para producción:
```bash
vercel --prod
```

## Variables de entorno en Vercel

En el dashboard de Vercel, configura:

```
VITE_API_URL=http://backend-production-d8f8.up.railway.app
VITE_TOKEN_STORAGE_KEY=agrigo_auth_token
VITE_ENV=production
```

## Dominios personalizados

1. Ve a Settings → Domains
2. Agrega tu dominio personalizado
3. Configura DNS según las instrucciones

## Configuración automática

El archivo `vercel.json` ya está configurado con:
- Rewrites para SPA routing
- Cache headers optimizados
- Build commands correctos
