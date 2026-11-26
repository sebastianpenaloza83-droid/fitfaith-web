
-- 1. Tabla EMPLEADO
CREATE TABLE empleado (
    id_empleado INT AUTO_INCREMENT PRIMARY KEY,
    nombre_empleado VARCHAR(100) NOT NULL,
    telefono VARCHAR(20),
    email VARCHAR(100),
    rol VARCHAR(50)
);

-- 2. Tabla CLIENTE (Afiliados al gimnasio)
CREATE TABLE cliente (
    id_cliente INT AUTO_INCREMENT PRIMARY KEY,
    nombre_cliente VARCHAR(100) NOT NULL,
    telefono VARCHAR(20),
    email VARCHAR(100),
    fecha_registro DATE
);

-- 3. Tabla PLAN_SERVICIO (Sustituye a producto: mensualidades, tiqueteras, etc.)
CREATE TABLE plan_servicio (
    id_plan INT AUTO_INCREMENT PRIMARY KEY,
    nombre_plan VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10,2) NOT NULL,
    duracion_dias INT NOT NULL
);

-- 4. Tabla VENTA (Registro de venta de planes o productos)
CREATE TABLE venta (
    id_venta INT AUTO_INCREMENT PRIMARY KEY,
    fecha_venta DATETIME NOT NULL,
    total_venta DECIMAL(10,2) NOT NULL,
    id_cliente INT,
    id_empleado INT,
    FOREIGN KEY (id_cliente) REFERENCES cliente(id_cliente),
    FOREIGN KEY (id_empleado) REFERENCES empleado(id_empleado)
);

-- 5. Tabla DETALLE_VENTA / FACTURACIÓN (Detalle de los planes vendidos en la factura)
CREATE TABLE facturacion (
    id_factura INT AUTO_INCREMENT PRIMARY KEY,
    id_venta INT,
    id_plan INT,
    cantidad INT NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (id_venta) REFERENCES venta(id_venta),
    FOREIGN KEY (id_plan) REFERENCES plan_servicio(id_plan)
);

-- 6. Tabla ACCESOS_GIMNASIO (Control de entrada y salida de los afiliados)
CREATE TABLE registro_acceso (
    id_registro INT AUTO_INCREMENT PRIMARY KEY,
    id_cliente INT,
    fecha_hora_ingreso DATETIME NOT NULL,
    estado_membresia VARCHAR(20),
    FOREIGN KEY (id_cliente) REFERENCES cliente(id_cliente)
);