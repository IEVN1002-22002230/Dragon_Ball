# DragonBall — Angular PWA

Aplicación Angular que consulta la API REST de Dragon Ball y permite instalarse como aplicación en dispositivos compatibles. Se conserva la interfaz y la funcionalidad original del proyecto; los cambios se enfocan en habilitar PWA y publicación en GitHub Pages.

## Requisitos
- Node.js 22.22.3 o superior (requerido por Angular CLI 22).
- npm.

## Ejecutar en desarrollo
```bash
npm install
npm start
```
Abre `http://localhost:4200/`. En desarrollo el Service Worker está desactivado intencionalmente; la instalación PWA se prueba con compilación de producción servida por HTTPS o localhost.

## Probar la PWA localmente
```bash
npm install
npm run build
npx http-server dist/dragon_ball/browser -p 8080
```
Abre `http://localhost:8080/`. También puedes usar cualquier servidor estático local. Para comprobar instalación desde un celular, el sitio debe estar publicado por HTTPS y el teléfono debe poder acceder a esa URL.

## Publicar en GitHub Pages con Git
1. Crea un repositorio público llamado exactamente `DragonBall` (respetando mayúsculas).
2. Sube el contenido de esta carpeta a la rama `main`. No subas `node_modules`, `.angular` ni `dist`.
3. En GitHub abre **Settings → Pages** y en **Build and deployment** selecciona **GitHub Actions**.
4. En cada push a `main`, el workflow `.github/workflows/deploy.yml` compilará y publicará la PWA.
5. La URL será `https://TU-USUARIO.github.io/DragonBall/`. Sustituye `TU-USUARIO` por tu usuario de GitHub.

Comandos iniciales de Git (desde esta carpeta):
```bash
git init
git add .
git commit -m "Publicar DragonBall PWA"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/DragonBall.git
git push -u origin main
```
Si ya tienes un repositorio Git configurado, conserva tu remoto y solo agrega, confirma y sube los cambios.

## Instalar en el celular
- **Android (Chrome):** abre la URL HTTPS publicada, toca el menú ⋮ y elige **Instalar aplicación** o **Agregar a pantalla de inicio**.
- **iPhone (Safari):** abre la URL, toca **Compartir** y selecciona **Agregar a pantalla de inicio**.

## Capacidades PWA implementadas
- `public/manifest.webmanifest`: nombre, nombre corto, modo standalone, colores, orientación e iconos.
- `ServiceWorkerModule.register`: registra `ngsw-worker.js` en compilaciones de producción.
- `ngsw-config.json`: precarga el shell y define caché de API e imágenes. Las respuestas API se guardan con estrategia freshness (hasta 1 día); las imágenes usan performance (hasta 7 días).
- El caché permite mostrar recursos previamente guardados cuando no hay conexión. La consulta de personajes requiere una primera conexión para poblar el caché; no se garantiza que una consulta nunca visitada esté disponible sin Internet.

## Importante sobre GitHub Pages
El workflow está preparado para el repositorio `DragonBall`, tal como pide la práctica. Si decides usar otro nombre de repositorio, cambia `/DragonBall/` en `.github/workflows/deploy.yml` por `/<NOMBRE-REPOSITORIO>/`.

## Archivos principales
- `src/app/heroes/heroes.service.ts`: consumo de la API.
- `src/app/app-module.ts`: registro del Service Worker.
- `public/manifest.webmanifest`: manifiesto PWA.
- `ngsw-config.json`: reglas de caché.
- `.github/workflows/deploy.yml`: publicación automática en GitHub Pages.

## Verificación
Después del despliegue, abre la URL HTTPS en Chrome y revisa DevTools → Application → Manifest y Service Workers. Prueba instalarla y, después de cargar personajes con conexión, activa modo avión para comprobar los recursos cacheados.
