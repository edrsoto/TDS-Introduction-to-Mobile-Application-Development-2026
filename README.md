# To-Do List App

Aplicación móvil y web para la gestión de listas de tareas desarrollada con **Ionic 9**, **Angular 22** y **Capacitor 9** (con soporte nativo para **Android**). Permite autenticar usuarios, visualizar un resumen del progreso diario, crear tareas clasificadas por categoría, marcarlas como completadas, eliminarlas y consultar su detalle completo.

---

## Tabla de Contenidos

1. [Características Principales](#características-principales)
2. [Tecnologías Utilizadas](#tecnologías-utilizadas)
3. [Requisitos Previos](#requisitos-previos)
4. [Instalación y Ejecución en Web](#instalación-y-ejecución-en-web)
5. [Compilación y Ejecución en Android (Capacitor)](#compilación-y-ejecución-en-android-capacitor)
6. [Credenciales de Acceso](#credenciales-de-acceso)
7. [Estructura del Proyecto](#estructura-del-proyecto)
8. [Rutas y Protección de Navegación](#rutas-y-protección-de-navegación)
9. [Modelo de Datos y Persistencia](#modelo-de-datos-y-persistencia)
10. [Pruebas Unitarias, Linter y Auditoría](#pruebas-unitarias-linter-y-auditoría)

---

## Características Principales

### 1. Inicio de Sesión (`/login`)
- La aplicación inicia siempre en la pantalla de **Login** (`LoginPage`).
- Formulario reactivo con validación de:
  - **Correo electrónico**: obligatorio y con formato válido.
  - **Contraseña**: obligatoria, mínimo 4 caracteres, con botón para mostrar/ocultar texto.
- Bloquea el acceso a las demás vistas hasta ingresar credenciales válidas (`authGuard`).
- Muestra mensajes de error en pantalla y notificaciones *toast* ante credenciales inválidas.

### 2. Pantalla de Inicio (`/tabs/home`)
- Muestra un resumen en tiempo real de:
  - Total de **tareas pendientes**.
  - Total de **tareas completadas**.
  - **Progreso general** con barra de avance (`ion-progress-bar`) y porcentaje completado.
  - Desglose de pendientes y completadas por categoría (**Trabajo**, **Casa**, **Negocios**).
- Incluye accesos rápidos para **Agregar Nueva Tarea** y **Ver Lista de Tareas**.
- Muestra el correo de la sesión activa y un botón en la barra superior para **cerrar sesión** con diálogo de confirmación.

### 3. Lista de Tareas (`/tabs/tasks`)
- Muestra por defecto todas las **tareas pendientes**, con un selector (`ion-segment`) para alternar entre **Pendientes** y **Completadas**.
- Permite filtrar por categoría (**Todas**, **Trabajo**, **Casa**, **Negocios**) mediante chips interactivos.
- Cada elemento de la lista permite:
  - Marcar o desmarcar la tarea como completada mediante `ion-checkbox`.
  - Eliminar la tarea mediante botón con diálogo de confirmación (`AlertController`).
  - Hacer clic sobre la tarea para navegar a su vista de detalle.
- Incluye botón flotante (`ion-fab`) para crear una nueva tarea rápidamente.

### 4. Agregar Tareas (`/tabs/add`)
- Formulario reactivo con validación para registrar nuevas tareas con:
  - **Nombre / Título** (`title`)
  - **Descripción** (`description`)
  - **Tipo** (`trabajo`, `casa`, `negocios`)
- Al guardar, persiste la tarea, muestra una notificación de confirmación y redirige a la lista de tareas.

### 5. Detalles de Tarea (`/task/:id`)
- Muestra la información completa de la tarea seleccionada:
  - **Título**
  - **Descripción**
  - **Tipo** (insignia con ícono y color por categoría)
  - **Estado de completado** (`Pendiente` / `Completada`)
- Permite cambiar el estado de completado o eliminar la tarea directamente desde el detalle.

---

## Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
| --- | --- | --- |
| Angular | `22.3.0` | Framework principal, Signals, Reactive Forms y Router |
| Ionic Angular | `^9.0.0` | Componentes UI móviles (`@ionic/angular/lazy`) |
| Ionicons | `^8.1.0` | Iconografía vectorial |
| Capacitor Core / CLI / Android | `9.1.0` | Empaquetado nativo para Android |
| TypeScript | `~6.0.0` | Tipado estático |
| Vitest | `^5.1.0` | Ejecución de pruebas unitarias |
| ESLint + angular-eslint | `^10.10.0` / `22.8.0` | Análisis estático de código |

---

## Requisitos Previos

- **Node.js**: `>= 24.0.0` (requerido por `@capacitor/cli@9.1.0`; si usas `nvm`, ejecuta `nvm use 24`).
- **npm**: `>= 10.x`
- **Android Studio** (solo para compilar o ejecutar en emulador/dispositivo Android), con Android SDK y Gradle configurados.

---

## Instalación y Ejecución en Web

1. Clona el repositorio o sitúate en la carpeta del proyecto:
   ```bash
   cd to-do-list
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo local:
   ```bash
   npm start
   ```
   La aplicación estará disponible en `http://localhost:4200/`.

4. Para generar la compilación de producción en `www/`:
   ```bash
   npm run build
   ```

---

## Compilación y Ejecución en Android (Capacitor)

La configuración nativa se encuentra en `capacitor.config.ts`:
- `appId`: `com.todolist.app`
- `appName`: `To-Do List`
- `webDir`: `www`

1. Asegúrate de usar Node `>= 24`:
   ```bash
   nvm use 24
   ```

2. Compila la aplicación web y sincroniza los archivos hacia el proyecto Android:
   ```bash
   npm run build
   npx cap sync android
   ```

3. Abre el proyecto en Android Studio:
   ```bash
   npx cap open android
   ```

4. Desde Android Studio, selecciona un emulador o dispositivo físico y presiona **Run**.

---

## Credenciales de Acceso

Las credenciales válidas están definidas en `src/app/services/auth.service.ts` (`VALID_CREDENTIALS`):

- **Correo electrónico:** `usuario@correo.com`
- **Contraseña:** `123456`

*(Estas credenciales también se muestran como referencia en la pantalla de Login.)*

---

## Estructura del Proyecto

```text
to-do-list/
├── android/                         # Proyecto nativo Android generado por Capacitor
├── src/
│   ├── app/
│   │   ├── add-task/                # Página y módulo para agregar nuevas tareas
│   │   ├── guards/
│   │   │   └── auth.guard.ts        # Guards authGuard y guestGuard
│   │   ├── home/                    # Pantalla de Inicio (resumen, progreso y logout)
│   │   ├── login/                   # Pantalla de inicio de sesión
│   │   ├── models/
│   │   │   └── task.model.ts        # Interfaz Task, TaskType y metadatos de categorías
│   │   ├── services/
│   │   │   ├── auth.service.ts      # Estado de autenticación (sessionStorage + Signals)
│   │   │   ├── auth.service.spec.ts
│   │   │   ├── task.service.ts      # CRUD de tareas y métricas (localStorage + Signals)
│   │   │   └── task.service.spec.ts
│   │   ├── tabs/                    # Contenedor de navegación inferior (Inicio, Tareas, Agregar)
│   │   ├── task-detail/             # Pantalla de detalle de tarea (/task/:id)
│   │   ├── tasks/                   # Lista de tareas con filtros, check y eliminación
│   │   ├── app-routing.module.ts    # Rutas principales y guards
│   │   ├── app.component.*          # Componente raíz
│   │   └── app.module.ts            # Módulo raíz
│   ├── assets/                      # Recursos estáticos
│   ├── theme/                       # Variables de tema Ionic
│   ├── global.scss                  # Estilos globales y modo oscuro del sistema
│   └── index.html                   # Documento HTML principal (lang="es")
├── angular.json                     # Configuración de build y salida en www/
├── capacitor.config.ts              # Configuración de Capacitor
├── eslint.config.js                 # Reglas de ESLint
├── package.json                     # Dependencias, scripts y overrides de seguridad
└── tsconfig*.json                   # Configuración de TypeScript
```

---

## Rutas y Protección de Navegación

| Ruta | Página / Módulo | Guard | Descripción |
| --- | --- | --- | --- |
| `/` | Redirección | — | Redirige a `/login` |
| `/login` | `LoginPageModule` | `guestGuard` | Pantalla de inicio de sesión |
| `/tabs/home` | `HomePageModule` | `authGuard` | Resumen de tareas y cierre de sesión |
| `/tabs/tasks` | `TasksPageModule` | `authGuard` | Lista de tareas pendientes/completadas |
| `/tabs/add` | `AddTaskPageModule` | `authGuard` | Formulario para crear una nueva tarea |
| `/task/:id` | `TaskDetailPageModule` | `authGuard` | Detalle de la tarea seleccionada |
| `**` | Redirección | — | Redirige a `/login` |

---

## Modelo de Datos y Persistencia

### Modelo `Task` (`src/app/models/task.model.ts`)
```ts
export type TaskType = 'trabajo' | 'casa' | 'negocios';

export interface Task {
  id: string;
  title: string;
  description: string;
  type: TaskType;
  completed: boolean;
  createdAt: number;
}
```

### Almacenamiento Local
- **Tareas (`localStorage`)**: Se almacenan bajo la clave `todo_list_tasks_v1`. Si no existen datos previos, `TaskService` inicializa 3 tareas de ejemplo (una por cada categoría).
- **Sesión (`sessionStorage`)**: Se almacena bajo la clave `todo_list_session_v1`. Garantiza que al abrir la aplicación por primera vez se solicite el login y que la sesión se conserve durante la navegación activa hasta cerrar sesión.

---

## Pruebas Unitarias, Linter y Auditoría

Ejecutar la suite de pruebas unitarias con Vitest:
```bash
npm test -- --watch=false
```

Ejecutar el análisis de ESLint:
```bash
npm run lint
```

Verificar vulnerabilidades de dependencias:
```bash
npm audit
```
*(En `package.json` se incluye `"overrides": { "tar": "^8.1.4" }` para mitigar la vulnerabilidad reportada en `tar <= 8.0.1`.)*
