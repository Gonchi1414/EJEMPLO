# Bitácora de Amor — Backend API (Express + Prisma + Neon PostgreSQL)

Backend RESTful en **Node.js + Express.js + Prisma ORM + PostgreSQL (Neon)** para la aplicación móvil **"Bitácora de Amor"** (El reto de las 100 citas para parejas).

## Características principales
- **Base de datos PostgreSQL en Neon con Prisma ORM:** Esquema tipado en [prisma/schema.prisma](prisma/schema.prisma) (`DateItem`, `DateSlot`, `Photo`, `Template`, `Memory`).
- **Catálogo fijo de 100 citas (1–100):** Seed idempotente con 100 citas románticas, categorías, cantidad de espacios fotográficos (`1` a `4`) y guías detalladas de pose, encuadre y composición por espacio.
- **Completado automático por fecha:** Una cita pasa a `completed` automáticamente al registrar `completedAt`. El listado `GET /api/dates` calcula el progreso global (`total`, `completed`, `pending`, `percentage`) y soporta filtros `all`, `pending` y `completed`.
- **Validación estricta de fotografías (solo JPG/JPEG y PNG):** Triple capa de seguridad (extensión + MIME en Multer + firma binaria *magic bytes* + decodificación con Sharp) que rechaza archivos de video (`MP4`, `MOV`, `AVI`, `WebM`, `MKV`, etc.) y cualquier otro formato con HTTP `415`.
- **Plantillas 100% gratuitas:** Catálogo sin pagos ni bloqueos (`Marco Clásico`, `Polaroid`, `Collage`, `Tira de Cine`, `Editorial Minimalista`, `Álbum Scrapbook`), filtrables por `?photoCount=1|2|3|4`.
- **Personalización y exportación:** Guardado de recuerdos combinando cita, fotos, plantilla, título, dedicatoria, paleta de colores y tamaño de impresión (`A4`, `A5`, `LETTER`, `SQUARE_HD`), con exportación lista para imprimir en **PDF (`pdfkit`)** e **imagen HD/UHD (`sharp`)**.

## Instalación y ejecución

```bash
cp .env.example .env
# Configura DATABASE_URL en .env con tu cadena de conexión PostgreSQL / Neon
npm install
npm run prisma:generate
npm run prisma:push
npm run seed
npm run dev
```

Para ejecutar las pruebas de flujo completo (end-to-end):

```bash
npm run test:smoke
```

## Endpoints principales

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Estado del servidor, conexión Neon y conteo de catálogo |
| `GET` | `/api/dates?status=all\|pending\|completed` | Listado de citas con filtros y barra de progreso |
| `GET` | `/api/dates/:id` | Detalle de cita, guías de pose por espacio y fotos |
| `PATCH` | `/api/dates/:id/completion` | Registrar/actualizar `completedAt` (marca completada) |
| `PUT` | `/api/dates/:id/photos/:slotIndex` | Subir o reemplazar foto (`multipart/form-data`, campo `photo`) |
| `DELETE` | `/api/dates/:id/photos/:slotIndex` | Eliminar foto de un espacio |
| `GET` | `/api/templates?photoCount=2` | Listar plantillas gratuitas por cantidad de fotos |
| `GET` | `/api/templates/palettes` | Listar paletas de colores predefinidas |
| `PUT` | `/api/dates/:id/memory` | Guardar/actualizar recuerdo personalizado |
| `GET` | `/api/dates/:id/memory` | Obtener recuerdo personalizado combinado |
| `GET` | `/api/dates/:id/memory/export/pdf` | Descargar PDF listo para imprimir |
| `GET` | `/api/dates/:id/memory/export/image` | Descargar imagen HD/UHD (`?format=png\|jpg&resolution=hd\|uhd`) |
