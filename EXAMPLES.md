# Ejemplos de Uso - Agrigo Frontend

## 📚 Tabla de Contenidos

- [Autenticación](#autenticación)
- [Uso de Hooks](#uso-de-hooks)
- [Creación de Componentes](#creación-de-componentes)
- [Manejo de Formularios](#manejo-de-formularios)
- [Llamadas a la API](#llamadas-a-la-api)

## 🔐 Autenticación

### Login básico

```typescript
import { useAuth } from '@/hooks';

function MyComponent() {
  const { login, user, isAuthenticated } = useAuth();

  const handleLogin = async () => {
    try {
      await login({
        email: 'usuario@example.com',
        password: 'password123'
      });
      // Redirigir o mostrar mensaje de éxito
    } catch (error) {
      // Manejar error
    }
  };

  return (
    <div>
      {isAuthenticated ? (
        <p>Hola, {user?.username}</p>
      ) : (
        <button onClick={handleLogin}>Login</button>
      )}
    </div>
  );
}
```

### Logout

```typescript
const { logout } = useAuth();

const handleLogout = () => {
  logout();
  navigate('/login');
};
```

### Verificar autenticación

```typescript
const { isAuthenticated, isLoading } = useAuth();

if (isLoading) {
  return <div>Cargando...</div>;
}

if (!isAuthenticated) {
  return <Navigate to="/login" />;
}
```

## 🎣 Uso de Hooks

### useAuth Hook

```typescript
import { useAuth } from '@/hooks';

function Component() {
  const {
    user,           // Usuario actual
    token,          // JWT token
    isAuthenticated,// Estado de autenticación
    isLoading,      // Estado de carga
    login,          // Función de login
    register,       // Función de registro
    logout,         // Función de logout
    refreshUser     // Actualizar datos del usuario
  } = useAuth();

  // ... tu lógica
}
```

## 🧩 Creación de Componentes

### Componente con Input

```typescript
import { Input } from '@/components';

function FormExample() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  return (
    <Input
      label="Correo Electrónico"
      type="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      error={error}
      placeholder="tu@email.com"
      required
    />
  );
}
```

### Componente con Button

```typescript
import { Button } from '@/components';

function ButtonExample() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    // ... lógica
    setLoading(false);
  };

  return (
    <>
      <Button 
        variant="primary" 
        onClick={handleSubmit}
        isLoading={loading}
        fullWidth
      >
        Enviar
      </Button>

      <Button variant="secondary">
        Cancelar
      </Button>

      <Button variant="danger">
        Eliminar
      </Button>
    </>
  );
}
```

### Componente con Card

```typescript
import { Card } from '@/components';

function CardExample() {
  return (
    <Card title="Mi Tarjeta">
      <p>Contenido de la tarjeta</p>
      <Button>Acción</Button>
    </Card>
  );
}
```

## 📝 Manejo de Formularios

### Formulario completo de login

```typescript
import React, { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks';
import { Input, Button, Card } from '@/components';

export const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError(''); // Limpiar error al escribir
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    // Validación
    if (!formData.email || !formData.password) {
      setError('Todos los campos son requeridos');
      return;
    }

    setIsLoading(true);
    try {
      await login(formData);
      navigate('/dashboard');
    } catch (err: any) {
      setError(
        err.response?.data?.message || 
        'Error al iniciar sesión'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card title="Iniciar Sesión">
      <form onSubmit={handleSubmit}>
        {error && (
          <div className="alert alert-error">{error}</div>
        )}

        <Input
          label="Email"
          type="email"
          value={formData.email}
          onChange={(e) => handleChange('email', e.target.value)}
          required
        />

        <Input
          label="Contraseña"
          type="password"
          value={formData.password}
          onChange={(e) => handleChange('password', e.target.value)}
          required
        />

        <Button 
          type="submit" 
          fullWidth 
          isLoading={isLoading}
        >
          Iniciar Sesión
        </Button>
      </form>
    </Card>
  );
};
```

## 🌐 Llamadas a la API

### Crear un nuevo Repository

```typescript
// src/repositories/product.repository.ts
import { apiClient } from '@/config';
import { AxiosResponse } from 'axios';

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

export class ProductRepository {
  private readonly basePath = '/api/products';

  async getAll(): Promise<Product[]> {
    const response: AxiosResponse<Product[]> = await apiClient.get(
      this.basePath
    );
    return response.data;
  }

  async getById(id: number): Promise<Product> {
    const response: AxiosResponse<Product> = await apiClient.get(
      `${this.basePath}/${id}`
    );
    return response.data;
  }

  async create(product: Omit<Product, 'id'>): Promise<Product> {
    const response: AxiosResponse<Product> = await apiClient.post(
      this.basePath,
      product
    );
    return response.data;
  }

  async update(id: number, product: Partial<Product>): Promise<Product> {
    const response: AxiosResponse<Product> = await apiClient.put(
      `${this.basePath}/${id}`,
      product
    );
    return response.data;
  }

  async delete(id: number): Promise<void> {
    await apiClient.delete(`${this.basePath}/${id}`);
  }
}

export const productRepository = new ProductRepository();
```

### Crear un Service

```typescript
// src/services/product.service.ts
import { productRepository, Product } from '@/repositories/product.repository';

export class ProductService {
  async getAllProducts(): Promise<Product[]> {
    return await productRepository.getAll();
  }

  async getProductById(id: number): Promise<Product> {
    return await productRepository.getById(id);
  }

  async createProduct(product: Omit<Product, 'id'>): Promise<Product> {
    // Validaciones o lógica adicional
    if (!product.name || product.price <= 0) {
      throw new Error('Datos inválidos');
    }

    return await productRepository.create(product);
  }

  async updateProduct(id: number, product: Partial<Product>): Promise<Product> {
    return await productRepository.update(id, product);
  }

  async deleteProduct(id: number): Promise<void> {
    await productRepository.delete(id);
  }
}

export const productService = new ProductService();
```

### Usar en un componente

```typescript
import { useState, useEffect } from 'react';
import { productService, Product } from '@/services/product.service';

function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.getAllProducts();
      setProducts(data);
    } catch (err: any) {
      setError(err.message || 'Error al cargar productos');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Cargando...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {products.map(product => (
        <Card key={product.id} title={product.name}>
          <p>{product.description}</p>
          <p>Precio: ${product.price}</p>
        </Card>
      ))}
    </div>
  );
}
```

## 🛡️ Crear Rutas Protegidas

```typescript
// src/App.tsx
import { ProtectedRoute } from '@/router';
import { ProductsPage } from '@/pages';

function App() {
  return (
    <Routes>
      <Route
        path="/products"
        element={
          <ProtectedRoute>
            <ProductsPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
```

## 🎨 Estilos Personalizados

```css
/* Usar variables CSS globales */
.my-component {
  background-color: var(--primary-color);
  color: var(--white);
  border-radius: 8px;
  padding: 1rem;
  box-shadow: var(--shadow);
  transition: all 0.3s ease;
}

.my-component:hover {
  box-shadow: var(--shadow-hover);
  transform: translateY(-2px);
}
```

## 📱 Responsive Design

```css
/* Mobile First */
.container {
  padding: 1rem;
}

/* Tablet */
@media (min-width: 768px) {
  .container {
    padding: 2rem;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .container {
    padding: 3rem;
  }
}
```

---

Para más información, consulta el [README.md](./README.md) principal.
