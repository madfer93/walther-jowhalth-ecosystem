# Ecosistema Digital: Dr. Walther Parrado & Jowhalth Academy

Este es el repositorio central del ecosistema digital unificado para el **Dr. Walther Parrado** y **Jowhalth Academy**, desarrollado con **React (Next.js App Router)**, **TypeScript**, **Tailwind CSS** y **Supabase** como backend en la nube.

Este proyecto está configurado como una aplicación multi-dominio unificada (Monorepo conceptual) que corre sobre **Vercel**, respondiendo de forma dinámica según el dominio de entrada (`waltherparrado.com` o `jowhalthacademy.com`).

---

## 🛠️ Stack Tecnológico
*   **Frontend:** Next.js (App Router), Tailwind CSS, TypeScript.
*   **Backend & Base de Datos:** Supabase (PostgreSQL, Auth, Storage y RLS).
*   **Hosting de Video:** Cloudflare Stream (reproducción cifrada HLS + marca de agua dinámica).
*   **Pasarela de Pagos:** Wompi (Bancolombia) en COP.
*   **Facturación DIAN:** J&M Facturación Electrónica SaaS (UBL 2.1) en Servidor B.
*   **Automatización de Leads:** Chatbot de WhatsApp conectado a `whatsapp-saas-backend` en Servidor A (línea dedicada).

---

## 📂 Estructura del Proyecto (Multi-Dominio)

Para servir múltiples dominios desde una sola instancia de Next.js en Vercel, se implementa reescritura de rutas por middleware:

```
src/
├── app/
│   ├── layout.tsx                 # Layout global y fuentes (Outfit)
│   ├── globals.css                # Estilos globales y Tailwind CSS
│   # Ruteo dinámico por sub-sitio:
│   ├── waltherparrado/            # Vistas de waltherparrado.com (Sitio Personal & Blog)
│   │   ├── page.tsx               # Landing Page del Dr. Walther
│   │   ├── blog/                  # Blog de opinión y reflexiones
│   │   └── projects/              # Catálogo interactivo de proyectos (Projects Explorer)
│   │       └── page.tsx           # Dashboard con buscador, categorías y expansión IA
│   ├── jowhalthacademy/           # Vistas de jowhalthacademy.com (LMS & Embudo)
│   │   ├── page.tsx               # Catálogo e inscripción de cursos
│   │   ├── lms/                   # Panel de clases (cifrado Cloudflare Stream)
│   │   └── showcase/              # Portafolio estudiantil temporal (Showcase)
│   ├── admin/                     # Panel Administrativo Unificado (Común)
│   │   └── page.tsx               # Dashboard de gestión total
│   └── api/                       # Endpoints y Webhooks (Wompi, Facturación, Bot)
└── middleware.ts                  # Enrutador inteligente por Host
```

### 🧠 ¿Cómo funciona el Ruteo en `middleware.ts`?
El middleware intercepta la cabecera `host` de la solicitud entrante:
*   Si el host es `waltherparrado.com` (o subdominios locales), reescribe internamente la ruta hacia `/waltherparrado`.
*   Si el host es `jowhalthacademy.com`, reescribe internamente hacia `/jowhalthacademy`.
*   Las rutas comunes como `/admin` o `/api` se preservan para ambos entornos.

---

## 🗄️ Modelo de Base de Datos (Supabase PostgreSQL)

El ecosistema opera sobre la siguiente estructura relacional en Supabase:

1.  `profiles`: Datos de usuario (estudiante o administrador).
2.  `courses`: Catálogo de programas educativos de la academia.
3.  `modules`: Módulos asociados a cada curso.
4.  `lessons`: Clases dentro de cada módulo. Contiene el campo `cloudflare_stream_id`.
5.  `enrollments`: Registros de matrículas activas y fechas de validez.
6.  `student_projects`: Galería Showcase para publicar trabajos estudiantiles. Contiene la columna `expires_at` y `is_approved` para moderación.
7.  `dynamic_redirects`: Mapeo de enlaces cortos de redirección del sitio personal (ej: `/fundetec` -> `URL real`).
8.  `leads`: Prospectos captados por descargas o por el Bot de WhatsApp.

---

## 🔐 Variables de Entorno (`.env.local`)

Crea un archivo `.env.local` en la raíz del proyecto basándote en la siguiente lista de credenciales requeridas:

```bash
# Supabase (Conexión Base)
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key # Requerido para operaciones admin/webhooks

# Cloudflare Stream (Seguridad de Video)
CLOUDFLARE_STREAM_ACCOUNT_ID=your-cloudflare-account-id
CLOUDFLARE_STREAM_API_TOKEN=your-stream-api-token

# Wompi (Pasarela de Pagos)
NEXT_PUBLIC_WOMPI_PUBLIC_KEY=pub_test_...
WOMPI_PRIVATE_KEY=prv_test_...
WOMPI_INTEGRITY_SIGNATURE=your-signature-secret

# J&M Facturación Electrónica DIAN
JYMFAC_API_URL=https://facturacion.jymtechsolutions.online/api/v1
JYMFAC_API_KEY=your-jymfac-api-key

# WhatsApp Bot AI
NEXT_PUBLIC_WHATSAPP_BOT_NUMBER=+57XXXXXXXXXX
```

---

## 🚀 Instalación y Desarrollo Local

1.  **Instalar dependencias:**
    ```bash
    npm install
    ```

2.  **Iniciar servidor de desarrollo:**
    ```bash
    npm run dev
    ```

3.  **Simulación de dominios en local:**
    Para probar el ruteo multi-dominio en local, edita tu archivo de configuración `hosts` en Windows (`C:\Windows\System32\drivers\etc\hosts`) agregando:
    ```hosts
    127.0.0.1  local.waltherparrado.com
    127.0.0.1  local.jowhalthacademy.com
    ```
    Luego podrás acceder mediante `http://local.waltherparrado.com:3000` y `http://local.jowhalthacademy.com:3000`.

---

## 📦 Assets Multimedia Optimizados
Los 201 assets históricos de la web de WordPress han sido descargados y optimizados a formato **WebP** para garantizar un alto rendimiento SEO.
*   **Ruta local de assets optimizados:** `C:\Users\madfe\Downloads\waltherparrado_media_webp`
*   Estos archivos se deben cargar al bucket público de Supabase Storage `/assets` en la fase 2.

---

## 📂 Catálogo de Proyectos (Projects Explorer)

Hemos implementado un **Explorador de Proyectos** interactivo inspirado en `proyectos.fundetec.cloud` para listar y expandir dinámicamente los miniproyectos del ecosistema.

### 📝 ¿Cómo agregar un nuevo proyecto?
Toda la información se lee dinámicamente desde el archivo de base de datos local:
[projects.json](file:///c:/Users/madfe/OneDrive/Documentos/GitHub/walther-jowhalth-ecosystem/src/data/projects.json)

Para añadir un nuevo proyecto, simplemente agrega un objeto al array en el JSON con el siguiente formato:
```json
{
  "id": "clave-unica-proyecto",
  "title": "Nombre del Proyecto",
  "description": "Breve descripción comercial para la tarjeta.",
  "extendedDescription": "Descripción detallada del funcionamiento, lógica de IA o casos de uso para la vista ampliada.",
  "category": "CATEGORIA", // Ej: AUTOMATIZACION, I.A. / ML, WEB APP, CIBERSEGURIDAD, EDUCACION
  "stack": ["Tecnologia 1", "Tecnologia 2"],
  "githubUrl": "https://github.com/...",
  "demoUrl": "https://...", // Opcional
  "author": "Nombre del Creador"
}
```

### 🤝 Flujo de Colaboración (Manuel & Sr. Walter)
Dado que el Sr. Walter agregará sus propios proyectos, el flujo colaborativo recomendado es:
1. El Sr. Walter crea su cuenta de GitHub.
2. Hace un **Fork** de este repositorio en su perfil personal de GitHub.
3. Edita localmente el archivo `src/data/projects.json` agregando su nuevo proyecto.
4. Envía un **Pull Request (PR)** a este repositorio principal.
5. Al aprobar y fusionar el PR, la web en producción se actualizará de forma 100% automática con su nuevo proyecto visible en el explorador.
