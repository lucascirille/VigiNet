# VigiNet

Proyecto de aplicación móvil y backend para gestión de alarmas vecinales.

> [!IMPORTANT]
> **Requisito Fundamental:** Para probar y ejecutar correctamente esta aplicación, es necesario contar con un **Dispositivo Físico Android**. 
> La aplicación utiliza funcionalidades nativas (como notificaciones y ubicación en segundo plano) que no funcionan correctamente en simuladores o en la versión web. Asegúrate de tener instalada la aplicación **Expo Go** en tu dispositivo Android.

## Requisitos Previos

*   Node.js (versión LTS recomendada)
*   npm (incluido con Node.js)
*   PostgreSQL (Base de datos)
*   Dispositivo Android con **Expo Go** instalado.

## Configuración del Proyecto

### 1. Backend

El backend maneja la lógica del servidor y la conexión a la base de datos.

1.  Navega a la carpeta del backend:
    ```bash
    cd Backend
    ```
2.  Instala las dependencias:
    ```bash
    npm install
    ```
3.  Configura las variables de entorno:
    Asegúrate de tener un archivo `.env` configurado con la URL de tu base de datos y otras variables necesarias (ej. `DATABASE_URL`, `JWT_SECRET`).
    
4.  Inicializa la base de datos (Prisma):
    Ejecuta el siguiente comando para generar el cliente de Prisma y ejecutar las migraciones:
    ```bash
    npm run setup
    ```
    *Alternativamente: `npx prisma migrate dev` para desarrollo.*

5.  Inicia el servidor de desarrollo:
    ```bash
    npm run dev
    ```
    El servidor debería estar corriendo en el puerto configurado (usualmente 3000 o 3001).

### 2. Frontend (Aplicación Móvil)

1.  Navega a la carpeta del frontend:
    ```bash
    cd Frontend
    ```
2.  Instala las dependencias:
    ```bash
    npm install
    ```
3.  Inicia la aplicación con Expo:
    ```bash
    npm start
    ```
    (o `npx expo start`)

4.  **En tu dispositivo Android:**
    *   Abre la aplicación **Expo Go**.
    *   Escanea el código QR que aparece en la terminal.
    *   Espera a que la aplicación cargue los bundles.

## Inicialización de Datos (Base de Datos)

Para que la aplicación funcione con datos iniciales de ubicación (País, Provincia, Localidad, Vecindarios), puedes ejecutar los siguientes comandos SQL en tu base de datos PostgreSQL:

```sql
-- 1. Crear el País
INSERT INTO "Pais" ("paisId", "nombre") 
VALUES (1, 'Argentina');

-- 2. Crear la Provincia (apuntando a Argentina)
INSERT INTO "Provincia" ("provinciaId", "nombre", "paisId") 
VALUES (1, 'Buenos Aires', 1);

-- 3. Crear la Localidad (Quilmes, apuntando a Buenos Aires)
INSERT INTO "Localidad" ("localidadId", "nombre", "provinciaId") 
VALUES (1, 'Quilmes', 1);

-- 4. Crear Vecindarios
INSERT INTO "Vecindario" ("vecindarioId", "nombre", "localidadId")
VALUES
    (1, 'Quilmes Oeste', 1),
    (2, 'Quilmes Centro', 1),
    (3, 'Quilmes Este', 1),
    (4, 'La Colonia', 1),
    (5, 'Solano', 1),
    (6, 'San Francisco Solano', 1),
    (7, 'San Juan', 1),
    (8, 'Ezpeleta', 1),
    (9, 'Ezpeleta Oeste', 1);
```

## 🎨 Referencia del diseño
Esta es la maqueta que utilizamos como referencia para nuestro proyecto, pueden verlo aquí:
[Ver la maqueta de Figma](https://www.figma.com/design/LlOOOIzJxwIaQaiF6L1tq7/Alarma-vecinal---TP-Final-Aplicaciones-M%C3%B3viles?node-id=0-1&t=XhdcCPBdjDQrf7cj-1)
