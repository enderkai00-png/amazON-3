# Cómo Correr el Proyecto Imitación de Amazon

Este documento explica cómo ejecutar el proyecto tanto con Docker como sin Docker.

## Prerrequisitos

### Para ejecución sin Docker:
- Node.js (versión 18 o superior)
- npm
- MySQL (versión 8.0 o superior)

### Para ejecución con Docker:
- Docker Desktop instalado y ejecutándose

## Opción 1: Ejecutar con Docker (Recomendado)

1. Asegúrate de que Docker Desktop esté ejecutándose en tu máquina.

2. Abre una terminal en la raíz del proyecto (`Chingatumadre ian/AMAZON.2.0/AMAZON.2.0/imit_x/`).

3. Ejecuta el siguiente comando:
   ```
   docker-compose up
   ```

4. Espera a que los contenedores se construyan y inicien. Verás mensajes indicando que los servicios están listos.

5. Accede a la aplicación:
   - Frontend: http://localhost:8100
   - Backend API: http://localhost:4000

6. Para detener los contenedores, presiona `Ctrl+C` en la terminal o ejecuta:
   ```
   docker-compose down
   ```

**Nota:** Si usas Docker Desktop, puedes usar el botón "Start" en la interfaz para iniciar los contenedores después de la primera ejecución.

## Opción 2: Ejecutar sin Docker

### Configuración de la Base de Datos

1. Instala y configura MySQL en tu máquina.

2. Crea una base de datos llamada `imit_amazon`.

3. Ejecuta los scripts SQL para configurar las tablas:
   - `server/schema.sql` para el esquema de la base de datos
   - `server/test_accounts.sql` para cuentas de prueba

### Ejecutar el Backend

1. Abre una terminal y navega a la carpeta `server`:
   ```
   cd server
   ```

2. Instala las dependencias:
   ```
   npm install
   ```

3. Crea un archivo `.env` en la carpeta `server` con las variables de entorno para la base de datos:
   ```
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=tu_usuario_mysql
   DB_PASSWORD=tu_password_mysql
   DB_NAME=imit_amazon
   PORT=4000
   ```

4. Ejecuta el servidor de desarrollo:
   ```
   npm run dev
   ```

El backend estará disponible en http://localhost:4000

### Ejecutar el Frontend

1. Abre otra terminal y navega a la raíz del proyecto:
   ```
   cd Chingatumadre ian/AMAZON.2.0/AMAZON.2.0/imit_x/
   ```

2. Instala las dependencias:
   ```
   npm install
   ```

3. Ejecuta el servidor de desarrollo del frontend:
   ```
   npm run dev -- --host 0.0.0.0 --port 8100
   ```

El frontend estará disponible en http://localhost:8100

## Cuentas de Prueba

Para probar la aplicación, usa las cuentas de prueba definidas en `TEST_ACCOUNTS.md`.

## Notas Adicionales

- El proyecto incluye hot reload tanto para backend como frontend durante el desarrollo.
- Si encuentras errores de conexión a la base de datos, verifica que MySQL esté ejecutándose y que las credenciales en `.env` sean correctas.
- Para desarrollo, se recomienda usar la opción con Docker para evitar configuraciones manuales de la base de datos.
