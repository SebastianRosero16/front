# 🚀 Guía Rápida de Inicio - Agrigo Frontend

## ⚡ Inicio Rápido (5 minutos)

### 1. Instalar dependencias

```bash
cd c:\backend\frontend
npm install
```

### 2. Configurar variables de entorno

El archivo `.env` ya está creado con la configuración correcta:

```env
VITE_API_URL=http://backend-production-d8f8.up.railway.app
VITE_TOKEN_STORAGE_KEY=agrigo_auth_token
VITE_ENV=development
```

### 3. Iniciar el servidor de desarrollo

```bash
npm run dev
```

¡Listo! La aplicación estará corriendo en `http://localhost:3000`

---

## 📋 Comandos Útiles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia servidor de desarrollo en puerto 3000 |
| `npm run build` | Genera build de producción en carpeta `dist/` |
| `npm run preview` | Preview del build de producción |
| `npm run lint` | Ejecuta ESLint para verificar código |

---

## 🏗️ Estructura Creada

```
frontend/
├── src/
│   ├── config/              ✅ Configuración (env, axios)
│   ├── models/              ✅ Interfaces TypeScript
│   ├── repositories/        ✅ Patrón Repository
│   ├── services/            ✅ Lógica de negocio
│   ├── context/             ✅ Estado global
│   ├── hooks/               ✅ Custom hooks
│   ├── components/          ✅ Componentes UI
│   │   ├── Navbar/
│   │   ├── Input/
│   │   ├── Button/
│   │   └── Card/
│   ├── pages/               ✅ Páginas
│   │   ├── HomePage/
│   │   ├── LoginPage/
│   │   ├── RegisterPage/
│   │   └── DashboardPage/
│   ├── router/              ✅ Rutas y guards
│   ├── styles/              ✅ Estilos globales
│   ├── App.tsx              ✅ Componente raíz
│   └── main.tsx             ✅ Entry point
├── .env                     ✅ Variables de entorno
├── .env.example             ✅ Ejemplo de variables
├── package.json             ✅ Dependencias
├── tsconfig.json            ✅ Config TypeScript
├── vite.config.ts           ✅ Config Vite
├── vercel.json              ✅ Config Vercel
├── README.md                ✅ Documentación completa
├── DEPLOYMENT.md            ✅ Guía de despliegue
├── EXAMPLES.md              ✅ Ejemplos de uso
└── QUICKSTART.md            ✅ Esta guía
```

---

## 🎯 Características Implementadas

### ✅ Arquitectura
- [x] Arquitectura limpia (Repository, Service, Context)
- [x] TypeScript estricto con interfaces
- [x] Separación de responsabilidades
- [x] Patrones de diseño aplicados

### ✅ Autenticación
- [x] Login con JWT
- [x] Registro de usuarios
- [x] Manejo de tokens en localStorage
- [x] Interceptores HTTP para auth
- [x] Rutas protegidas
- [x] Context API para estado global

### ✅ UI/UX
- [x] Diseño profesional y moderno
- [x] Responsive (mobile-first)
- [x] Componentes reutilizables
- [x] Feedback visual (loading, errors)
- [x] Navegación fluida

### ✅ Páginas
- [x] Home - Landing page
- [x] Login - Inicio de sesión
- [x] Register - Registro
- [x] Dashboard - Panel de control

### ✅ Configuración
- [x] Variables de entorno
- [x] Cliente Axios configurado
- [x] ESLint setup
- [x] TypeScript aliases
- [x] Vite optimizado

---

## 🌐 Próximos Pasos

### Para desarrollo local:

1. **Probar la aplicación**
   - Navega a `http://localhost:3000`
   - Prueba el registro de usuario
   - Prueba el login
   - Explora el dashboard

2. **Verificar integración con backend**
   - Asegúrate de que el backend en Railway esté corriendo
   - Verifica que las llamadas API funcionen
   - Revisa la consola del navegador para errores

### Para despliegue:

1. **Subir a GitHub** (si aún no lo has hecho)
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Agrigo Frontend"
   git remote add origin <tu-repo-url>
   git push -u origin main
   ```

2. **Desplegar en Vercel**
   - Sigue las instrucciones en [DEPLOYMENT.md](./DEPLOYMENT.md)
   - Configura las variables de entorno
   - Deploy automático desde GitHub

---

## 🔧 Resolución de Problemas

### Errores de TypeScript
Los errores de TypeScript que ves actualmente son normales y se resolverán automáticamente al ejecutar:
```bash
npm install
```

### Puerto en uso
Si el puerto 3000 está en uso:
```bash
# El servidor Vite te preguntará automáticamente si quieres usar otro puerto
# O configura un puerto diferente en vite.config.ts
```

### Problemas de CORS
Si tienes errores de CORS, asegúrate de que el backend tenga configurado:
```java
.allowedOrigins("http://localhost:3000", "https://tu-app.vercel.app")
```

### Variables de entorno no cargadas
Recuerda que las variables deben empezar con `VITE_`:
- ✅ `VITE_API_URL`
- ❌ `API_URL`

---

## 📚 Documentación Adicional

- **[README.md](./README.md)** - Documentación completa del proyecto
- **[EXAMPLES.md](./EXAMPLES.md)** - Ejemplos de uso y código
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Guía de despliegue en Vercel

---

## 💡 Tips Útiles

1. **Hot Reload**: Vite recarga automáticamente los cambios
2. **TypeScript**: Aprovecha el autocompletado de VS Code
3. **DevTools**: Usa React DevTools para debugging
4. **Network Tab**: Monitorea las llamadas API en DevTools

---

## ✨ ¡Todo listo!

Tu frontend está completamente configurado y listo para usar. Ejecuta:

```bash
npm run dev
```

Y comienza a desarrollar! 🚀
