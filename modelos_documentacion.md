# Documentación de Modelos de Datos - Sistema de Vuelos

Este documento describe la estructura, propósito y relaciones de los modelos de datos implementados en el sistema de gestión de vuelos.

## 1. Modelo: Usuario (User)
**Propósito:** Gestionar la información de los usuarios registrados en el sistema, permitiendo diferenciar entre administradores y clientes.

### Atributos:
- `id_usuario` (Integer, PK): Identificador único autoincremental.
- `nombre` (String): Nombre completo del usuario.
- `correo` (String, Unique): Dirección de correo electrónico (se utiliza para el inicio de sesión).
- `password` (String): Contraseña encriptada mediante bcrypt.
- `rol` (Enum): Define los permisos del usuario (`admin` o `cliente`). Por defecto es `cliente`.

### Funcionamiento:
Utiliza un hook `beforeCreate` para encriptar la contraseña automáticamente antes de guardarla en la base de datos.

---

## 2. Modelo: Vuelo (Flight)
**Propósito:** Almacenar la información detallada de los vuelos disponibles en el sistema.

### Atributos:
- `id_vuelo` (Integer, PK): Identificador único autoincremental.
- `origen` (String): Ciudad o aeropuerto de salida.
- `destino` (String): Ciudad o aeropuerto de llegada.
- `fecha_salida` (Date): Fecha y hora programada para la salida.
- `fecha_llegada` (Date): Fecha y hora programada para la llegada.
- `capacidad` (Integer): Número total de asientos disponibles originalmente.
- `asientos_disponibles` (Integer): Número de asientos que quedan libres tras las reservas.
- `precio` (Decimal): Costo por asiento en el vuelo.

---

## 3. Modelo: Reserva (Reservation)
**Propósito:** Registrar las reservaciones realizadas por los clientes para vuelos específicos.

### Atributos:
- `id_reserva` (Integer, PK): Identificador único autoincremental.
- `id_usuario` (Integer, FK): Relación con el usuario que realiza la reserva.
- `id_vuelo` (Integer, FK): Relación con el vuelo reservado.
- `cantidad_asientos` (Integer): Número de asientos reservados en esa operación.
- `estado` (String): Estado de la reserva (ej. "Activa", "Cancelada"). Por defecto "Activa".

---

## Relaciones (ER)

El sistema implementa las siguientes relaciones para asegurar la integridad de los datos:

1. **Usuario - Reservas (1:N):**
   - Un `Usuario` puede tener múltiples `Reservas`.
   - Una `Reserva` pertenece obligatoriamente a un único `Usuario`.

2. **Vuelo - Reservas (1:N):**
   - Un `Vuelo` puede estar asociado a múltiples `Reservas`.
   - Una `Reserva` corresponde a un único `Vuelo`.

Estas relaciones permiten que al consultar una reserva, se pueda obtener fácilmente la información del cliente y los detalles del vuelo (origen, destino, horario) mediante el uso de `Eager Loading` (Include) de Sequelize.
