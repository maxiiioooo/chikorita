# 🚗 Plan Chikorita

> Herramienta de productividad digital monousuario para el Departamento de Tránsito de la Municipalidad de Rengo, Chile.

---

## 📋 Descripción

**Plan Chikorita** es un sistema de gestión operativa interna diseñado exclusivamente para digitalizar y automatizar las tareas diarias de un funcionario del Departamento de Tránsito. El sistema centraliza la agenda de exámenes de conducción, aplica automáticamente las reglas de penalización por reprobaciones, genera informes de historial y envía un briefing diario con la agenda del día.

---

## ✨ Funcionalidades del MVP

| Módulo | Descripción |
|---|---|
| 📅 **Agenda Digital** | CRUD completo de exámenes de conducción con campos: RUT, nombre, clase de licencia (A–F), tipo de examen y resultado |
| ⚖️ **Motor de Reglas** | Bloqueo automático por reprobaciones teóricas: 1ª→30 días, 2ª→60 días, 3ª→180 días |
| 🤖 **Daily Briefing** | Mensaje automático diario a las 08:00 AM con agenda, tareas urgentes y horas extras del mes |
| 📊 **Generador de Informes** | Historial completo por RUT con exportación a PDF y CSV |
| 🗂️ **Módulo Admin** | Registro de horas extras y lista de tareas (To-Do list) |

---

## 🛠️ Stack Tecnológico

### Frontend
- **React + Vite** — Framework y bundler
- **React Router DOM** — Navegación entre módulos
- **Axios** — Cliente HTTP
- **TailwindCSS v3** — Estilos
- **jsPDF + html2canvas** — Exportación PDF
- **date-fns** — Manejo de fechas

### Backend / Middleware
- **n8n (auto-alojado)** — Lógica de negocio y APIs via webhooks
- **Docker** — Contenedor de n8n

### Base de Datos
- **Supabase (PostgreSQL)** — Base de datos en la nube

---

## 🏗️ Arquitectura

```
Frontend (React)  →  n8n Webhooks  →  Supabase (PostgreSQL)
```

El frontend **nunca se conecta directamente a Supabase**. Toda la lógica de negocio vive en n8n como middleware. El frontend solo consume los contratos de API expuestos por los webhooks.

---

## 📁 Estructura del Proyecto

```
src/
├── core/
│   ├── ApiClient.js        # Único punto de acceso a webhooks de n8n
│   ├── AppStore.jsx        # Estado global (Context API + useReducer)
│   └── constants.js        # Enums y valores fijos
├── shell/
│   ├── AppShell.jsx        # Contenedor principal: sidebar + contenido
│   ├── Sidebar.jsx         # Navegación lateral fija
│   └── NotificationBar.jsx # Mensajes globales de éxito/error
├── modules/
│   ├── agenda/             # Agenda del día, nuevo examen, resultados
│   ├── informes/           # Generador de informes y exportación
│   └── admin/              # Horas extras y lista de tareas
└── shared/
    ├── components/         # Button, Input, Table, Badge, Modal, Card
    ├── hooks/              # useApiCall, useForm, useRutValidation
    └── utils/              # formatRut, formatFecha, calcularDiasRestantes
```

---

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js v18+
- Docker Desktop
- Cuenta en [Supabase](https://supabase.com)

### 1. Clonar el repositorio

```bash
git clone https://github.com/maxiiioooo/chikorita.git
cd chikorita
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Copia el archivo de ejemplo y llena los valores:

```bash
cp .env.example .env
```

```env
VITE_API_BASE_URL=http://localhost:5678/webhook
VITE_API_KEY=tu_api_key_aqui
```

### 4. Levantar n8n con Docker

```bash
docker compose --env-file .env up -d
```

n8n estará disponible en `http://localhost:5678`

### 5. Ejecutar el frontend

```bash
npm run dev
```

La app estará disponible en `http://localhost:5173`

---

## 🔌 API Endpoints (n8n Webhooks)

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/rut/validar?rut=` | Valida estado del RUT |
| POST | `/examen/resultado` | Registra resultado de examen |
| POST | `/postulante/guardar` | Crea o actualiza postulante |
| POST | `/examen/agendar` | Agenda nuevo examen |
| GET | `/agenda/dia?fecha=` | Lista exámenes del día |
| GET | `/historial?rut=` | Historial completo por RUT |
| POST | `/horas-extras` | CRUD horas extras |
| POST | `/tareas` | CRUD tareas |
| GET | `/informe/rut?rut=` | Datos para generar informe |

---

## 🔒 Seguridad

- El sistema es **monousuario y privado** — sin registro público ni autenticación multi-rol
- Las credenciales de Supabase solo existen en n8n (variables de entorno del servidor)
- Todos los webhooks están protegidos con header `X-API-Key`
- Row Level Security (RLS) habilitado en todas las tablas de Supabase
- El archivo `.env` está excluido del repositorio via `.gitignore`

---

## 🗺️ Roadmap

- [x] Base de datos Supabase con schema completo
- [x] Motor de reglas y penalizaciones en n8n
- [x] CRUD de agenda y postulantes
- [x] Daily Briefing automático
- [x] Generador de informes
- [x] Frontend React con dark mode
- [ ] Migración a VPS con dominio propio
- [ ] Integración WhatsApp para Daily Briefing
- [ ] Módulo de estadísticas mensuales

---

## 👤 Autor

Desarrollado por **maxiiioooo**
Municipalidad de Rengo — Departamento de Tránsito

---

## 📄 Licencia

Uso interno exclusivo. Todos los derechos reservados.