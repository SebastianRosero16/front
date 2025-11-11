# Guía de Contribución - Agrigo Frontend

¡Gracias por tu interés en contribuir a Agrigo Frontend! Esta guía te ayudará a entender cómo trabajar en el proyecto.

## 📋 Tabla de Contenidos

- [Código de Conducta](#código-de-conducta)
- [Cómo Contribuir](#cómo-contribuir)
- [Estándares de Código](#estándares-de-código)
- [Estructura de Commits](#estructura-de-commits)
- [Pull Requests](#pull-requests)
- [Reportar Bugs](#reportar-bugs)

## 📜 Código de Conducta

Este proyecto sigue un código de conducta profesional. Se espera:

- Respeto mutuo entre colaboradores
- Comunicación constructiva
- Enfoque en resolver problemas
- Mantener un ambiente profesional

## 🤝 Cómo Contribuir

### 1. Fork y Clone

```bash
# Fork el repositorio en GitHub
# Luego clona tu fork
git clone https://github.com/TU_USUARIO/backend.git
cd backend/frontend
```

### 2. Crear una rama

```bash
# Desde la rama main
git checkout -b feature/nombre-descriptivo

# O para bugs
git checkout -b fix/nombre-del-bug
```

### 3. Hacer cambios

- Sigue los [estándares de código](#estándares-de-código)
- Añade tests si es aplicable
- Actualiza documentación si es necesario

### 4. Commit

```bash
git add .
git commit -m "feat: descripción del cambio"
```

### 5. Push y Pull Request

```bash
git push origin feature/nombre-descriptivo
```

Luego crea un Pull Request en GitHub.

## 💻 Estándares de Código

### TypeScript

```typescript
// ✅ Bien - Tipos explícitos
interface User {
  id: number;
  name: string;
}

const getUser = (id: number): User => {
  // ...
};

// ❌ Mal - Sin tipos
const getUser = (id) => {
  // ...
};
```

### Naming Conventions

```typescript
// ✅ Componentes - PascalCase
export const UserProfile: React.FC = () => {};

// ✅ Funciones y variables - camelCase
const getUserData = () => {};
const isAuthenticated = true;

// ✅ Constantes - UPPER_SNAKE_CASE
const API_BASE_URL = 'https://api.example.com';

// ✅ Interfaces - PascalCase con 'I' opcional
interface UserData {}
// o
interface IUserData {}

// ✅ Types - PascalCase
type LoginPayload = {
  email: string;
  password: string;
};
```

### Estructura de Archivos

```typescript
// ✅ Orden de imports
// 1. React y librerías externas
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// 2. Imports internos con alias
import { useAuth } from '@/hooks';
import { Button, Input } from '@/components';

// 3. Estilos
import './Component.css';

// 4. Tipos e interfaces
interface Props {
  title: string;
}

// 5. Componente
export const Component: React.FC<Props> = ({ title }) => {
  // ...
};
```

### Componentes

```typescript
// ✅ Bien - Componente funcional con tipos
import React from 'react';

interface UserCardProps {
  name: string;
  email: string;
  onEdit?: () => void;
}

export const UserCard: React.FC<UserCardProps> = ({ 
  name, 
  email, 
  onEdit 
}) => {
  return (
    <div className="user-card">
      <h3>{name}</h3>
      <p>{email}</p>
      {onEdit && <button onClick={onEdit}>Edit</button>}
    </div>
  );
};

// ❌ Mal - Sin tipos, sin estructura clara
export const UserCard = (props) => {
  return <div>{props.name}</div>;
};
```

### Manejo de Errores

```typescript
// ✅ Bien - Manejo explícito de errores
try {
  const data = await apiCall();
  setData(data);
} catch (error: any) {
  const message = error.response?.data?.message || 'Error desconocido';
  setError(message);
  console.error('Error en apiCall:', error);
}

// ❌ Mal - Sin manejo de errores
const data = await apiCall();
setData(data);
```

### Hooks personalizados

```typescript
// ✅ Bien - Hook con tipo de retorno explícito
export const useLocalStorage = <T,>(
  key: string,
  initialValue: T
): [T, (value: T) => void] => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value: T) => {
    setStoredValue(value);
    window.localStorage.setItem(key, JSON.stringify(value));
  };

  return [storedValue, setValue];
};
```

## 📝 Estructura de Commits

Usa [Conventional Commits](https://www.conventionalcommits.org/):

```bash
# Features
git commit -m "feat: agregar página de productos"
git commit -m "feat(auth): implementar refresh token"

# Fixes
git commit -m "fix: corregir validación de formulario"
git commit -m "fix(login): resolver error de redirección"

# Documentation
git commit -m "docs: actualizar README con ejemplos"

# Styles
git commit -m "style: mejorar diseño del navbar"

# Refactor
git commit -m "refactor: simplificar lógica de autenticación"

# Tests
git commit -m "test: agregar tests para UserService"

# Chores
git commit -m "chore: actualizar dependencias"
```

### Tipos de commits:

- `feat`: Nueva funcionalidad
- `fix`: Corrección de bugs
- `docs`: Cambios en documentación
- `style`: Cambios de estilo (formato, CSS)
- `refactor`: Refactorización de código
- `test`: Agregar o modificar tests
- `chore`: Tareas de mantenimiento

## 🔍 Pull Requests

### Checklist antes de crear PR:

- [ ] El código compila sin errores
- [ ] Se siguieron los estándares de código
- [ ] Se actualizó la documentación si es necesario
- [ ] Se agregaron tests si aplica
- [ ] El commit sigue la estructura correcta
- [ ] Se probó localmente

### Plantilla de PR:

```markdown
## Descripción
Breve descripción de los cambios

## Tipo de cambio
- [ ] Bug fix
- [ ] Nueva feature
- [ ] Breaking change
- [ ] Documentación

## ¿Cómo se ha probado?
Describe las pruebas realizadas

## Screenshots (si aplica)
Agrega capturas de pantalla

## Checklist
- [ ] Mi código sigue los estándares del proyecto
- [ ] He revisado mi propio código
- [ ] He comentado código complejo
- [ ] He actualizado la documentación
- [ ] Mis cambios no generan nuevos warnings
```

## 🐛 Reportar Bugs

### Antes de reportar:

1. Busca si el bug ya fue reportado
2. Verifica que estés usando la última versión
3. Intenta reproducir el bug

### Template para reportar bugs:

```markdown
## Descripción del bug
Descripción clara y concisa

## Para reproducir
Pasos para reproducir:
1. Ir a '...'
2. Click en '...'
3. Ver error

## Comportamiento esperado
Qué debería pasar

## Screenshots
Si aplica

## Entorno
- OS: [ej. Windows 11]
- Browser: [ej. Chrome 120]
- Node version: [ej. 18.17.0]

## Contexto adicional
Cualquier información relevante
```

## 🏗️ Agregar Nuevas Features

### Checklist para nuevas features:

1. **Planificación**
   - [ ] Definir alcance de la feature
   - [ ] Diseñar arquitectura si es complejo
   - [ ] Definir interfaces TypeScript

2. **Implementación**
   - [ ] Crear modelos necesarios
   - [ ] Implementar repository si requiere API
   - [ ] Implementar service
   - [ ] Crear componentes UI
   - [ ] Agregar estilos

3. **Testing**
   - [ ] Probar en desarrollo
   - [ ] Probar edge cases
   - [ ] Probar responsive design

4. **Documentación**
   - [ ] Actualizar README si es necesario
   - [ ] Agregar ejemplo en EXAMPLES.md
   - [ ] Documentar funciones complejas

## 📚 Recursos

- [React Docs](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [React Router](https://reactrouter.com/)

## 💬 Preguntas

Si tienes preguntas, puedes:
- Crear un issue con la etiqueta `question`
- Revisar issues existentes
- Consultar la documentación

---

¡Gracias por contribuir a Agrigo! 🌾
