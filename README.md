# Aves de Guatemala (`actividad5_061812151`)

Aplicación móvil multiplataforma (**Android**, **iOS** y **Web**) desarrollada con **React Native** y **Expo (SDK 58)** que permite consultar y visualizar registros de aves observadas en Guatemala mediante la **API v3 de Xeno-canto**.

---

## Tabla de contenidos

- [Características principales](#características-principales)
- [Tecnologías y dependencias](#tecnologías-y-dependencias)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Flujo de la aplicación](#flujo-de-la-aplicación)
- [Requisitos previos](#requisitos-previos)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Configuración de API y soporte Web (CORS)](#configuración-de-api-y-soporte-web-cors)
- [Notas sobre el código fuente](#notas-sobre-el-código-fuente)
- [Licencia](#licencia)

---

## Características principales

- **Pantalla de Inicio (`InicioScreen`)**:
  - Formulario con campos para **Nombre Completo** y **Número de Carnet** (con teclado numérico para el carnet).
  - Validación básica que impide continuar si alguno de los campos está vacío, mostrando una alerta (`Alert.alert`).
- **Consulta a la API v3 de Xeno-canto (`AvesScreen`)**:
  - Realiza peticiones HTTP `GET` al endpoint `https://xeno-canto.org/api/3/recordings` con la consulta `cnt:"guatemala" grp:birds`.
  - Valida el código de estado HTTP y que el encabezado `Content-Type` corresponda a `application/json` antes de parsear la respuesta.
  - Muestra un indicador de carga (`ActivityIndicator`) mientras se obtienen los registros y mensajes descriptivos ante errores de red o formato.
- **Listado de aves en tarjetas (`FlatList`)**:
  - Cada tarjeta presenta un avatar con las iniciales del nombre común de la especie, un botón de audio (`▶`, actualmente marcado con alerta `"Función en desarrollo"`), **Familia/Especie** (`gen` + `sp`), **Nombre** (`en`), **Ubicación** (`cnt` - `loc`) y **Describidor / Tipo** (`rec` y `type`).
- **Compatibilidad multiplataforma**:
  - Soporte nativo para Android e iOS y soporte Web mediante `react-native-web` y un proxy CORS cuando `Platform.OS === 'web'`.

---

## Tecnologías y dependencias

| Paquete | Versión | Propósito |
| --- | --- | --- |
| `expo` | `~58.0.26` | Framework y herramientas de desarrollo Expo |
| `react` | `19.3.0` | Biblioteca base de UI |
| `react-native` | `0.88.1` | Runtime móvil multiplataforma |
| `react-dom` | `19.3.0` | Renderizado en navegador para soporte Web |
| `react-native-web` | `^0.21.4` | Adaptador de componentes React Native para Web |
| `@react-navigation/native` | `^7.5.2` | Contenedor de navegación |
| `@react-navigation/native-stack` | `^7.21.1` | Navegador tipo Stack nativo (`Inicio` → `Aves`) |
| `react-native-safe-area-context` | `~5.11.1` | Manejo de áreas seguras en pantalla |
| `react-native-screens` | `~4.30.1` | Optimización de pantallas nativas para navegación |
| `expo-audio` | `~58.0.12` | Plugin/módulo de audio configurado en `app.json` |
| `expo-status-bar` | `~58.0.5` | Control de barra de estado |

---

## Estructura del proyecto

```text
actividad5_061812151/
├── App.js                  # Punto principal de la app (pantallas, navegación, API y estilos)
├── index.js                # Registro del componente raíz con Expo (registerRootComponent)
├── app.json                # Configuración de Expo (nombre, íconos, orientación y plugins)
├── package.json            # Dependencias y scripts de ejecución
├── AGENTS.md               # Lineamientos de desarrollo para Expo / React Native
├── LICENSE                 # Licencia MIT
├── assets/                 # Recursos gráficos de la aplicación
│   ├── icon.png
│   ├── splash-icon.png
│   ├── favicon.png
│   ├── android-icon-foreground.png
│   ├── android-icon-background.png
│   └── android-icon-monochrome.png
└── src/                    # Módulos separados (no importados actualmente por App.js)
    ├── components/
    │   └── AveCard.js
    └── screens/
        ├── InicioScreen.js
        └── AvesScreen.js
```

---

## Flujo de la aplicación

```text
[InicioScreen]
  ├── Ingreso de Nombre Completo y Número de Carnet
  ├── Validación de campos requeridos
  └── Botón "Cargar" ──▶ Navegación a "Aves" (Stack Navigator)
                             │
                             ▼
                       [AvesScreen]
                         ├── Web: petición vía CORS_PROXY_URL/?url=<API_URL>
                         ├── iOS/Android: petición directa a xeno-canto.org/api/3/recordings
                         └── Renderizado de resultados en FlatList
```

---

## Requisitos previos

- **Node.js** (versión LTS recomendada) y **npm**.
- Para pruebas en dispositivo físico: aplicación **Expo Go** instalada en Android o iOS.
- Para emuladores locales: **Android Studio** (Android) o **Xcode** (iOS en macOS).
- Conexión a internet para consultar la API de Xeno-canto.

---

## Instalación y ejecución

1. **Clonar el repositorio e ingresar al directorio del proyecto:**

   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd actividad5_061812151
   ```

2. **Instalar dependencias:**

   ```bash
   npm install
   ```

   > **Nota:** Si agregas o actualizas paquetes compatibles con Expo SDK 58, utiliza `npx expo install <paquete>`.

3. **Iniciar el servidor de desarrollo:**

   ```bash
   npm start
   ```

   También puedes lanzar directamente una plataforma específica:

   ```bash
   npm run android   # Abre en emulador o dispositivo Android
   npm run ios       # Abre en simulador iOS (requiere macOS)
   npm run web       # Abre la versión web en el navegador
   ```

---

## Configuración de API y soporte Web (CORS)

En [`App.js`](App.js) se definen dos constantes principales:

- `XENO_CANTO_KEY`: Clave de API utilizada para autenticar las consultas en `https://xeno-canto.org/api/3/recordings`.
- `CORS_PROXY_URL`: URL del Cloudflare Worker (`https://actividad5.06182151.workers.dev`) usado exclusivamente cuando `Platform.OS === 'web'`, evitando bloqueos de CORS en navegadores web.

> **Recomendación de seguridad:** Para entornos de producción o repositorios públicos, se recomienda mover `XENO_CANTO_KEY` a variables de entorno locales (por ejemplo `.env` con prefijo `EXPO_PUBLIC_`) en lugar de mantener la clave directamente en el código fuente. El archivo `.gitignore` ya ignora `.env`, `.env.local` y `.env.*.local`.

---

## Notas sobre el código fuente

- Actualmente, toda la lógica activa de la aplicación (pantallas `InicioScreen` y `AvesScreen`, llamadas a la API v3 de Xeno-canto, navegación y estilos) reside en [`App.js`](App.js).
- La carpeta `src/` contiene una versión modularizada anterior (`src/screens/InicioScreen.js`, `src/screens/AvesScreen.js` y `src/components/AveCard.js`) que apunta a la API v2 de Xeno-canto y no está conectada a `App.js`.

---

## Licencia

Este proyecto se distribuye bajo la licencia **MIT**. Consulta el archivo [`LICENSE`](LICENSE) para más detalles.
