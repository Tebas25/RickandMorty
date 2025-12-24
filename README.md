# 🌌 Rick & Morty Wiki + AI Assistant

Una aplicación web interactiva que explora el universo de Rick and Morty, integrando la **API oficial** para datos en tiempo real y **Google Gemini AI** para generar descripciones creativas y sarcásticas de los personajes.

---

## Decisiones Arquitectónicas

### ¿Qué tecnologías usamos y por qué?

* **Vite:**
    * **Por qué:** Seleccionado por su excelencia en velocidad de arranque y pruebas en caliente (*Hot Module Replacement*). Su integración es nativa con TypeScript y React.
    * **Valor:** Permite una configuración inicial instantánea para empezar a desarrollar rápidamente, asegurando además un empaquetado (bundle) eficiente y optimizado para producción.

* **React:**
    * **Por qué:** Facilita la creación de una arquitectura basada en componentes reutilizables.
    * **Valor:** Permite que el desarrollo sea modular, evitando repetir código (principio *Don't Repeat Yourself*) y facilitando la escalabilidad de la aplicación. Su ecosistema robusto asegura soporte a largo plazo.

* **HeroUI (Tailwind CSS):**
    * **Por qué:** Para agilizar el desarrollo de la interfaz con componentes modernos y accesibles (Modales, Cards, Inputs) sin escribir CSS desde cero.

* **Google Gemini API:**
    * **Por qué:** Para agregar una capa de valor generativo, permitiendo que la aplicación no solo muestre datos estáticos, sino que "opine" sobre ellos.

---

## Guía de Implementación

Sigue estos pasos para ejecutar el proyecto en tu entorno local.

### 1. Prerrequisitos
* Tener instalado **Node.js** (v18 o superior).
* Un editor de código como VS Code.

### 2. Instalación de dependencias
Clona el repositorio e instala las librerías necesarias (configuradas previamente en `package.json`):

```bash
npm install
```

### 3. Configuración de Variables de Entorno
El proyecto utiliza la API de Google Gemini, por lo que requiere una clave de seguridad.
* Crea un archivo llamado .env en la raíz del proyecto.
* Toma como referencia el archivo .env.example.
* Agrega tu clave API:

```bash
VITE_GEMINI_API_KEY=tu_clave_api_aqui
```

### 4. Ejecución
Levanta el servidor de desarrollo local:

```bash
npm run dev