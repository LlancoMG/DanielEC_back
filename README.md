# 🚀 DanielEC Backend

Backend para tienda de suplementos DanielEC construido con Express, TypeScript y PostgreSQL.

## 📋 Características

- ✅ Autenticación JWT
- ✅ Gestión de productos
- ✅ Sistema de órdenes
- ✅ Enrutamiento estructurado
- ✅ Base de datos con Prisma ORM

## 🛠️ Stack Tecnológico

- **Framework**: Express.js
- **Lenguaje**: TypeScript
- **Base de Datos**: PostgreSQL
- **ORM**: Prisma
- **Auth**: JWT + bcryptjs
- **CORS**: Habilitado

## 📦 Dependencias instaladas

```json
{
  "@prisma/client": "^5.7.1",
  "bcryptjs": "^2.4.3",
  "cors": "^2.8.5",
  "dotenv": "^16.3.1",
  "express": "^4.18.2",
  "jsonwebtoken": "^9.1.2"
}
```

## 🔧 Configuración

### 1. PostgreSQL Local (Windows)

Si aún no tienes PostgreSQL:

```powershell
# Con Chocolatey
choco install postgresql

# O descárgalo desde: https://www.postgresql.org/download/
```

Después de instalar:

```powershell
# Conectarse a PostgreSQL
psql -U postgres

# Crear base de datos
CREATE DATABASE danielec_db;
CREATE USER danielec_user WITH PASSWORD 'password123';
GRANT ALL PRIVILEGES ON DATABASE danielec_db TO danielec_user;

# Salir
\\q
```

### 2. Estructura de carpetas

```
DanielEC-Backend/
├── src/
│   ├── api/              # Controladores
│   ├── routes/           # Rutas
│   ├── services/         # Lógica de negocio
│   ├── middlewares/      # Middlewares (auth, errors)
│   ├── models/           # Modelos de datos
│   ├── utils/            # Utilidades
│   └── index.ts          # Punto de entrada
├── prisma/
│   └── schema.prisma     # Esquema de BD
├── .env                  # Configuración (NO commitear)
├── package.json
└── tsconfig.json
```

## 🚀 Instalación y Ejecución

### 1. Instalar dependencias

```powershell
cd "c:\Users\LlNMe\OneDrive\Desktop\DanielEC-Backend"
$env:Path = "C:\Program Files\NodeJS;C:\Users\LlNMe\AppData\Roaming\npm;" + $env:Path
pnpm install
```

### 2. Configurar Base de Datos

```powershell
# Generar cliente Prisma
pnpm prisma:generate

# Ejecutar migraciones
pnpm prisma:migrate
```

### 3. Ejecutar servidor

```powershell
# Modo desarrollo (con hot reload)
pnpm dev

# Modo producción
pnpm build
pnpm start
```

El servidor estará disponible en: **http://localhost:3001**

## 📚 Endpoints

### 🔐 Autenticación (`/api/auth`)

```http
POST /api/auth/register
{
  "email": "usuario@example.com",
  "password": "password123",
  "name": "Nombre Usuario"
}

POST /api/auth/login
{
  "email": "usuario@example.com",
  "password": "password123"
}

GET /api/auth/me
Headers: { Authorization: "Bearer token_aqui" }
```

### 🛍️ Productos (`/api/products`)

```http
GET /api/products                          # Obtener todos
GET /api/products?skip=0&take=10           # Con paginación
GET /api/products/:id                      # Obtener uno
GET /api/products/category/:category       # Por categoría

POST /api/products                         # Crear (requiere auth)
{
  "name": "Creatina",
  "description": "Creatina pura",
  "price": 25.99,
  "category": "creatinas",
  "stock": 100,
  "image": "url_imagen"
}

PUT /api/products/:id                      # Actualizar (requiere auth)
DELETE /api/products/:id                   # Eliminar (requiere auth)
```

### 📦 Órdenes (`/api/orders`)

```http
GET /api/orders                            # Mis órdenes (requiere auth)
GET /api/orders/:id                        # Obtener una (requiere auth)

POST /api/orders                           # Crear orden (requiere auth)
{
  "items": [
    { "productId": 1, "quantity": 2 },
    { "productId": 3, "quantity": 1 }
  ]
}

PATCH /api/orders/:id/status               # Actualizar estado
{
  "status": "completed"
}
```

## ✅ Health Check

```http
GET /api/health
```

## 📝 Variables de Entorno

Editar el archivo `.env`:

```env
DATABASE_URL="postgresql://danielec_user:password123@localhost:5432/danielec_db"
JWT_SECRET="tu-clave-super-secreta-change-this"
PORT=3001
NODE_ENV=development
CORS_ORIGIN="http://localhost:3000"
MERCADOPAGO_ACCESS_TOKEN="tu-token"
```

## 🔧 Comandos Útiles

```powershell
# Ver base de datos en interfaz gráfica
pnpm prisma:studio

# Generar nuevas migraciones
pnpm prisma:migrate

# Ver logs Prisma en desarrollo
$env:DEBUG = "prisma:*"; pnpm dev
```

## 🚧 Próximas Implementaciones

- [ ] Pagos con Mercado Pago
- [ ] Roles y permisos
- [ ] Búsqueda avanzada
- [ ] Recomendaciones
- [ ] Sistema de reseñas
- [ ] Notificaciones

## 👤 Autor

Llanco Nahuen Mercado Galfre

## 📄 Licencia

MIT
