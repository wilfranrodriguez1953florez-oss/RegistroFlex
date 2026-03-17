# RegistroFlex

Sistema de información web para la gestión de usuarios y productos, con autenticación por roles, carrito de compras y panel administrativo. Desarrollado con Node.js, Express y MySQL.

---

## Tecnologías

| Categoría | Tecnología |
|-----------|------------|
| Runtime | Node.js |
| Framework | Express.js ^4.18.2 |
| Base de datos | MySQL + mysql2 ^3.8.0 |
| Autenticación | JWT ^9.0.2 + bcryptjs ^2.4.3 |
| Frontend | HTML5, CSS3, Bootstrap 4 |
| Librerías UI | SweetAlert2, DataTables, Moment.js, Font Awesome |
| Seguridad | X-Frame-Options, Content-Security-Policy, Cookie-Parser |
| Archivos | Multer ^1.4.5 (subida de imágenes) |

---

## Funcionalidades

### Administrador
- Crear, consultar, actualizar y eliminar usuarios
- Gestionar productos: crear, editar, activar/desactivar y eliminar
- Actualizar foto de perfil
- Ver y editar su propia información

### Usuario General
- Consultar y actualizar su información personal
- Eliminar su propia cuenta
- Actualizar foto de perfil
- Ver catálogo de productos activos
- Agregar, ver y eliminar productos del carrito

---

## Estructura del proyecto

```
RegistroFlex/
├── app/
│   ├── controllers/
│   │   ├── authentication.controller.js   # Login, register, tipo documento
│   │   └── Consultas.controller.js        # CRUD usuarios, productos, carrito
│   ├── middlewares/
│   │   └── authorization.js               # Validación JWT y roles
│   ├── pages/
│   │   ├── Admin/
│   │   │   └── Admin.html                 # Panel administrativo
│   │   ├── login.html
│   │   └── register.html
│   ├── public/
│   │   ├── Admin.js                       # Lógica frontend admin
│   │   ├── login.js
│   │   ├── register.js
│   │   └── style.css
│   ├── Librerias/                         # Bootstrap, jQuery, DataTables, etc.
│   ├── Images/
│   └── index.js                           # Servidor principal y rutas
├── database/
│   └── registroflex.sql                   # Script de base de datos
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## Dependencias

| Paquete | Versión | Uso |
|---------|---------|-----|
| `express` | ^4.18.2 | Framework del servidor |
| `mysql2` | ^3.8.0 | Conexión a MySQL |
| `bcryptjs` | ^2.4.3 | Encriptación de contraseñas |
| `jsonwebtoken` | ^9.0.2 | Autenticación JWT |
| `dotenv` | ^16.4.0 | Variables de entorno |
| `cookie-parser` | ^1.4.6 | Manejo de cookies |
| `multer` | ^1.4.5-lts.1 | Subida de archivos e imágenes |
| `jwt-decode` | ^4.0.0 | Decodificación de tokens JWT |

### Dependencias de desarrollo

| Paquete | Versión | Uso |
|---------|---------|-----|
| `nodemon` | ^3.0.3 | Reinicio automático en desarrollo |
| `jasmine` | ^5.1.0 | Testing |

---

## Instalación

### 1. Clona el repositorio

```bash
git clone https://github.com/tuusuario/RegistroFlex.git
cd RegistroFlex
```

### 2. Instala las dependencias

```bash
npm install
```

### 3. Configura las variables de entorno

```bash
cp .env.example .env
```

Edita el archivo `.env` con tus datos:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=registroflex
PORT=4000
JWT_SECRET=tu_clave_secreta
```

### 4. Crea la base de datos

Abre MySQL Workbench y ejecuta el script:

```
File → Open SQL Script → database/registroflex.sql → Ctrl+Shift+Enter
```

### 5. Inicia el servidor

```bash
# Desarrollo con nodemon
npm run dev
```

### 6. Abre en el navegador

```
http://localhost:4000
```

---

## Scripts disponibles

```bash
npm run dev    # Inicia el servidor con nodemon (desarrollo)
```

---

## API Endpoints

### Autenticación
| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/api/login` | Iniciar sesión |
| `POST` | `/api/register` | Registrar nuevo usuario |

### Usuarios — General
| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/api/ConsultaDataUser` | Datos del usuario logueado |
| `POST` | `/api/ConsultaDatosPersonales` | Consultar datos personales |
| `POST` | `/api/ActualizarMisDatosFormulario` | Actualizar datos personales |
| `DELETE` | `/api/EliminarDatosUsuarioFormulario` | Eliminar cuenta |
| `POST` | `/api/ActualizarFotoUsuario` | Actualizar foto de perfil |

### Usuarios — Administrador
| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/api/ConsultaDatosUsuarios` | Listar todos los usuarios |
| `POST` | `/api/CrearUsuarioNew` | Crear usuario |
| `POST` | `/api/ConsultaDataUsuriosEditarDatos` | Consultar usuario para editar |
| `PUT` | `/api/ActualizarDatosUsuarios` | Actualizar datos de usuario |

### Catálogos
| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/api/TipoDocumento` | Listar tipos de documento |
| `POST` | `/api/TipoDocumentoFormulario` | Tipos de documento (formulario) |
| `POST` | `/api/PaisFormulario` | Listar países |
| `POST` | `/api/ResidenciaFormulario` | Listar residencias |

### Productos — Usuario
| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/api/ConsultarProductos` | Listar productos activos |
| `POST` | `/api/AgregarAlCarrito` | Agregar producto al carrito |
| `GET` | `/api/ConsultarCarrito` | Ver carrito del usuario |
| `DELETE` | `/api/EliminarDelCarrito` | Quitar producto del carrito |

### Productos — Administrador
| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/api/CrearProducto` | Crear producto |
| `PUT` | `/api/ActualizarProducto` | Actualizar producto |
| `DELETE` | `/api/EliminarProducto` | Eliminar producto |

---

## Seguridad

- Autenticación con **JWT** almacenado en cookies
- Contraseñas hasheadas con **bcryptjs**
- Protección contra **Clickjacking** con headers `X-Frame-Options: DENY` y `Content-Security-Policy`
- Rutas protegidas por roles mediante middleware de autorización
- Variables de entorno para credenciales sensibles

---

## Variables de entorno

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `DB_HOST` | Host de la base de datos | `localhost` |
| `DB_USER` | Usuario de MySQL | `root` |
| `DB_PASSWORD` | Contraseña de MySQL | `mi_password` |
| `DB_NAME` | Nombre de la base de datos | `registroflex` |
| `PORT` | Puerto del servidor | `4000` |
| `JWT_SECRET` | Clave secreta para JWT | `clave_muy_segura` |

---

## Base de datos

### Tablas principales

| Tabla                | Descripción                          |
|----------------------|--------------------------------------|
| `datos_usuarios`     | Información personal de los usuarios |
| `usuario`            | Credenciales de acceso y perfil      |
| `perfiles`           | Roles del sistema (admin, usuario)   |
| `datos_pais`         | Catálogo de países                   |
| `datos_recidencia`   | Catálogo de ciudades                 |
| `datos_tipodocumento`| Tipos de documento de identidad      |
| `productos`          | Catálogo de productos                |
| `carrito`            | Productos seleccionados por usuario  |

---

## Autor
WILFRAN RODRIGUEZ FLOREZ
Desarrollado como proyecto del programa **Programación de Software** — SENA, fase de Evaluación.