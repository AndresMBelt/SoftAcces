CREATE DATABASE IF NOT EXISTS softacces_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE softacces_db;

CREATE TABLE roles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL,
  descripcion VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE modulos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL,
  ruta VARCHAR(100) NOT NULL,
  icono VARCHAR(50),
  orden INT DEFAULT 0
);

CREATE TABLE permisos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  rol_id INT NOT NULL,
  modulo_id INT NOT NULL,
  puede_ver TINYINT(1) DEFAULT 0,
  puede_crear TINYINT(1) DEFAULT 0,
  puede_editar TINYINT(1) DEFAULT 0,
  puede_eliminar TINYINT(1) DEFAULT 0,
  FOREIGN KEY (rol_id) REFERENCES roles(id) ON DELETE CASCADE,
  FOREIGN KEY (modulo_id) REFERENCES modulos(id) ON DELETE CASCADE,
  UNIQUE KEY unico_rol_modulo (rol_id, modulo_id)
);

CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  rol_id INT,
  activo TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (rol_id) REFERENCES roles(id) ON DELETE SET NULL
);

CREATE TABLE clientes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100),
  telefono VARCHAR(30),
  empresa VARCHAR(100),
  estado ENUM('activo','inactivo') DEFAULT 'activo',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE ventas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cliente_id INT,
  usuario_id INT,
  monto DECIMAL(12,2) NOT NULL,
  descripcion VARCHAR(255),
  fecha DATE NOT NULL,
  estado ENUM('pendiente','completada','cancelada') DEFAULT 'completada',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE SET NULL,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL
);

CREATE TABLE gastos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  categoria VARCHAR(100) NOT NULL,
  descripcion VARCHAR(255),
  monto DECIMAL(12,2) NOT NULL,
  fecha DATE NOT NULL,
  usuario_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL
);

CREATE TABLE productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT,
  precio DECIMAL(12,2) NOT NULL,
  stock INT DEFAULT 0,
  categoria VARCHAR(100),
  activo TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tickets_soporte (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cliente_id INT,
  asignado_a INT,
  titulo VARCHAR(200) NOT NULL,
  descripcion TEXT,
  prioridad ENUM('baja','media','alta','critica') DEFAULT 'media',
  estado ENUM('abierto','en_proceso','resuelto','cerrado') DEFAULT 'abierto',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE SET NULL,
  FOREIGN KEY (asignado_a) REFERENCES usuarios(id) ON DELETE SET NULL
);

INSERT INTO roles (nombre, descripcion) VALUES
  ('Administrador', 'Acceso total al sistema'),
  ('Gerente', 'Acceso a reportes, ventas y gestión general'),
  ('Vendedor', 'Acceso a CRM y módulo de ventas'),
  ('Soporte', 'Acceso a tickets y clientes'),
  ('Contador', 'Acceso a contabilidad e informes financieros');

INSERT INTO modulos (nombre, ruta, icono, orden) VALUES
  ('Inicio', '/dashboard', 'home', 1),
  ('CRM', '/crm', 'users', 2),
  ('Ventas', '/ventas', 'shopping-cart', 3),
  ('Contabilidad', '/contabilidad', 'dollar-sign', 4),
  ('Inventario', '/inventario', 'package', 5),
  ('Soporte', '/soporte', 'headphones', 6),
  ('Informes', '/informes', 'bar-chart-2', 7),
  ('Usuarios', '/usuarios', 'user-cog', 8);

INSERT INTO permisos (rol_id, modulo_id, puede_ver, puede_crear, puede_editar, puede_eliminar) VALUES
  (1,1,1,1,1,1),(1,2,1,1,1,1),(1,3,1,1,1,1),(1,4,1,1,1,1),
  (1,5,1,1,1,1),(1,6,1,1,1,1),(1,7,1,1,1,1),(1,8,1,1,1,1),
  (2,1,1,0,0,0),(2,2,1,1,1,0),(2,3,1,1,1,0),(2,4,1,0,0,0),
  (2,5,1,0,0,0),(2,6,1,0,0,0),(2,7,1,0,0,0),(2,8,0,0,0,0),
  (3,1,1,0,0,0),(3,2,1,1,1,0),(3,3,1,1,1,0),(3,4,0,0,0,0),
  (3,5,1,0,0,0),(3,6,0,0,0,0),(3,7,0,0,0,0),(3,8,0,0,0,0),
  (4,1,1,0,0,0),(4,2,1,0,1,0),(4,3,0,0,0,0),(4,4,0,0,0,0),
  (4,5,0,0,0,0),(4,6,1,1,1,0),(4,7,0,0,0,0),(4,8,0,0,0,0),
  (5,1,1,0,0,0),(5,2,0,0,0,0),(5,3,1,0,0,0),(5,4,1,1,1,0),
  (5,5,1,0,0,0),(5,6,0,0,0,0),(5,7,1,1,0,0),(5,8,0,0,0,0);

INSERT INTO clientes (nombre, email, telefono, empresa) VALUES
  ('Carlos Ramírez', 'carlos@empresa.com', '310-555-0101', 'Tech Solutions'),
  ('Laura Gómez', 'laura@innovatech.com', '311-555-0202', 'InnovaTech'),
  ('Miguel Torres', 'miguel@grupo.com', '312-555-0303', 'Grupo Torres');

INSERT INTO ventas (cliente_id, monto, descripcion, fecha) VALUES
  (1, 1200000, 'Licencia anual ERP', '2025-01-15'),
  (2, 850000, 'Módulo CRM', '2025-02-10'),
  (1, 650000, 'Soporte premium 6 meses', '2025-03-05'),
  (3, 2100000, 'Implementación completa', '2025-04-20');

INSERT INTO gastos (categoria, descripcion, monto, fecha) VALUES
  ('Personal', 'Nómina enero', 4000000, '2025-01-31'),
  ('Administración', 'Servicios oficina', 850000, '2025-01-31'),
  ('Publicidad', 'Pauta digital', 1200000, '2025-02-15'),
  ('Personal', 'Nómina febrero', 4000000, '2025-02-28');

INSERT INTO productos (nombre, descripcion, precio, stock, categoria) VALUES
  ('Licencia ERP Básico', 'Módulos esenciales para PYME', 1200000, 999, 'Software'),
  ('Licencia ERP Profesional', 'Suite completa de gestión', 2500000, 999, 'Software'),
  ('Módulo CRM', 'Gestión de clientes y ventas', 850000, 999, 'Módulos'),
  ('Soporte Premium', 'Soporte técnico prioritario anual', 650000, 999, 'Servicios');
