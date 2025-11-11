# 🌾 Agrigo Frontend

Frontend moderno y profesional para la plataforma Agrigo, construido con React, TypeScript y Vite siguiendo patrones de arquitectura limpia.

## 📋 Tabla de Contenidos

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Arquitectura](#arquitectura)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Desarrollo](#desarrollo)
- [Despliegue](#despliegue)
- [Estructura del Proyecto](#estructura-del-proyecto)

## ✨ Características

- ⚛️ **React 18** con TypeScript para desarrollo type-safe
- 🚀 **Vite** para bundling ultrarrápido
- 🔐 **Autenticación JWT** con manejo de tokens seguro
- 🎨 **Diseño profesional y responsivo**
- 📱 **Mobile-first design**
- 🏗️ **Arquitectura limpia** (Repository, Service, Context patterns)
- 🔄 **Interceptores HTTP** para manejo automático de autenticación
- 🛡️ **Rutas protegidas** con navegación condicional
- 📊 **Dashboard interactivo** con estadísticas

## 🛠️ Tecnologías

- **React 18.2** - Librería UI
- **TypeScript 5.2** - Tipado estático
- **Vite 5.0** - Build tool y dev server
- **React Router DOM 6.20** - Enrutamiento
- **Axios 1.6** - Cliente HTTP
- **CSS3** - Estilos personalizados

## 🏛️ Arquitectura

El proyecto sigue una **arquitectura limpia** con separación de responsabilidades:

```
src/
├── config/           # Configuración (env, axios client)
├── models/           # Interfaces y tipos TypeScript
├── repositories/     # Capa de acceso a datos (Patrón Repository)
├── services/         # Lógica de negocio
├── context/          # Estado global con Context API
├── hooks/            # Custom React hooks
├── components/       # Componentes reutilizables
├── pages/            # Páginas/vistas de la aplicación
├── router/           # Configuración de rutas y guards
└── styles/           # Estilos globales
```

### Patrones Implementados

1. **Repository Pattern**: Abstrae el acceso a la API
2. **Service Layer**: Orquesta repositorios y maneja lógica de negocio
3. **Context Pattern**: Manejo de estado global de autenticación
4. **Custom Hooks**: Encapsulación de lógica reutilizable
5. **Protected Routes**: Guards para rutas privadas

## 📦 Instalación

### Prerrequisitos

- Node.js 18+ 
- npm o yarn

### Pasos

1. **Clonar el repositorio**

```bash
cd frontend
```

2. **Instalar dependencias**

```bash
npm install
```

3. **Configurar variables de entorno**

```bash
cp .env.example .env
```

Edita el archivo `.env` con tu configuración:

```env
VITE_API_URL=http://backend-production-d8f8.up.railway.app
VITE_TOKEN_STORAGE_KEY=agrigo_auth_token
VITE_ENV=development
```

## ⚙️ Configuración

### Variables de Entorno

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `VITE_API_URL` | URL del backend en Railway | `http://backend-production-d8f8.up.railway.app` |
| `VITE_TOKEN_STORAGE_KEY` | Clave para almacenar JWT en localStorage | `agrigo_auth_token` |
| `VITE_ENV` | Entorno de ejecución | `development` o `production` |

### Configuración de Axios

El cliente HTTP está configurado con:
- **Base URL**: Tomada de `VITE_API_URL`
- **Timeout**: 30 segundos
- **Interceptores de request**: Adjunta automáticamente el token JWT
- **Interceptores de response**: Manejo global de errores 401

## 🚀 Desarrollo

### Iniciar servidor de desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

### Build para producción

```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist/`

### Preview de producción

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

## 🌐 Despliegue

### Despliegue en Vercel

1. **Crear cuenta en Vercel**
   - Ve a [vercel.com](https://vercel.com) y crea una cuenta

2. **Conectar repositorio**
   - Click en "New Project"
   - Importa tu repositorio de GitHub/GitLab/Bitbucket
   - Selecciona la carpeta `frontend`

3. **Configurar variables de entorno**
   
   En la configuración del proyecto en Vercel, agrega:
   
   ```
   VITE_API_URL=http://backend-production-d8f8.up.railway.app
   VITE_TOKEN_STORAGE_KEY=agrigo_auth_token
   VITE_ENV=production
   ```

4. **Configuración de build**
   
   Vercel detectará automáticamente Vite, pero asegúrate de:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

5. **Deploy**
   
   Click en "Deploy" y espera a que se complete el despliegue

### Configuración HTTPS y CORS

Asegúrate de que el backend en Railway tenga configurado:

```java
@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
            .allowedOrigins("https://tu-app.vercel.app")
            .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
            .allowedHeaders("*")
            .allowCredentials(true);
    }
}
```

## 📁 Estructura del Proyecto

```
frontend/
├── public/                 # Archivos estáticos
├── src/
│   ├── config/
│   │   ├── env.ts         # Configuración de variables de entorno
│   │   └── api-client.ts  # Cliente Axios con interceptores
│   │
│   ├── models/
│   │   ├── auth.model.ts  # Interfaces de autenticación
│   │   └── api.model.ts   # Interfaces de respuestas API
│   │
│   ├── repositories/
│   │   └── auth.repository.ts  # Repository de autenticación
│   │
│   ├── services/
│   │   └── auth.service.ts     # Service de autenticación
│   │
│   ├── context/
│   │   └── AuthContext.tsx     # Context de autenticación
│   │
│   ├── hooks/
│   │   └── useAuth.ts          # Hook personalizado de auth
│   │
│   ├── components/
│   │   ├── Navbar/             # Barra de navegación
│   │   ├── Input/              # Input reutilizable
│   │   ├── Button/             # Botón reutilizable
│   │   └── Card/               # Tarjeta reutilizable
│   │
│   ├── pages/
│   │   ├── HomePage/           # Página de inicio
│   │   ├── LoginPage/          # Página de login
│   │   ├── RegisterPage/       # Página de registro
│   │   └── DashboardPage/      # Dashboard del usuario
│   │
│   ├── router/
│   │   ├── ProtectedRoute.tsx  # Guard para rutas privadas
│   │   └── PublicRoute.tsx     # Guard para rutas públicas
│   │
│   ├── styles/
│   │   └── global.css          # Estilos globales
│   │
│   ├── App.tsx                 # Componente raíz
│   ├── main.tsx                # Punto de entrada
│   └── vite-env.d.ts           # Tipos de Vite
│
├── .env                        # Variables de entorno (local)
├── .env.example                # Ejemplo de variables
├── .gitignore
├── index.html                  # HTML base
├── package.json                # Dependencias y scripts
├── tsconfig.json               # Configuración TypeScript
├── vite.config.ts              # Configuración Vite
└── README.md                   # Este archivo
```

## 🔐 Autenticación

### Flujo de autenticación

1. Usuario envía credenciales a `POST /api/auth/login`
2. Backend valida y devuelve JWT token
3. Token se guarda en `localStorage`
4. Interceptor de Axios adjunta token en cada request
5. Rutas protegidas verifican existencia de token

### Endpoints de autenticación

```typescript
POST /api/auth/login      // Iniciar sesión
POST /api/auth/register   // Registrar usuario
GET  /api/auth/profile    // Obtener perfil
POST /api/auth/logout     // Cerrar sesión
GET  /api/auth/verify     // Verificar token
```

## 🎨 Componentes Principales

### Navbar
Barra de navegación con:
- Logo de Agrigo
- Enlaces condicionales según autenticación
- Información del usuario
- Botón de logout

### Input
Input personalizado con:
- Label opcional
- Manejo de errores
- Estilos consistentes
- Validación visual

### Button
Botón con variantes:
- `primary`: Acción principal
- `secondary`: Acción secundaria
- `danger`: Acción destructiva
- Estado de carga
- Ancho completo opcional

### Card
Tarjeta con:
- Título opcional
- Sombra y hover effects
- Diseño responsivo

## 📱 Páginas

### HomePage
- Hero section atractivo
- Características de la plataforma
- Call-to-actions

### LoginPage
- Formulario de inicio de sesión
- Validación de errores
- Redirección post-login

### RegisterPage
- Formulario de registro completo
- Validación de contraseñas
- Campos opcionales (nombre, apellido)

### DashboardPage
- Estadísticas del usuario
- Información de perfil
- Acciones rápidas
- Actividad reciente

## 🔧 Scripts Disponibles

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Inicia servidor de desarrollo |
| `npm run build` | Genera build de producción |
| `npm run preview` | Preview del build de producción |
| `npm run lint` | Ejecuta linter |

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es parte de Agrigo.

## 👥 Equipo

Desarrollado con ❤️ para Agrigo

---

**Nota**: Asegúrate de que el backend esté corriendo en Railway antes de iniciar el frontend. La URL del backend debe estar correctamente configurada en las variables de entorno.
