# Academia Webgae · Curso de Diseñador y Desarrollador Web Freelance

Formación práctica de **Webgae.com** ([https://webgae.com](https://webgae.com)) construida con **Astro** y **Tailwind CSS**, 100 % estática, sin backend y compatible con **GitHub Pages**.

## Qué incluye

- **12 módulos completos (145 lecciones)** en español de España: incluye el módulo ampliado *Administrar tu negocio freelance: gestión económica, fiscal, legal y profesional* con fuentes oficiales españolas (AEAT, Seguridad Social, AEPD y BOE) y evaluación interactiva de 6 casos prácticos.
- **Laboratorio Freelance y de Administración (10 herramientas en navegador)**: presupuestos, rentabilidad anual, propuestas, reuniones, proyectos, mantenimiento, control económico mensual, rentabilidad por proyecto, registro educativo de facturas y planificador de obligaciones.
- **Biblioteca de 21 plantillas editables y descargables** (10 recursos base + Kit documental de administración con 11 plantillas).
- **Proyecto final guiado** (caso completo *Restaurante Brasa Oliva*) con 10 fases guardables en `localStorage` y rúbrica de autoevaluación.
- **Progreso del alumno** guardado automáticamente en `localStorage`.

## Comandos locales

```bash
npm install
npm run dev            # Servidor de desarrollo en http://localhost:3000
npm run build          # Compilación estática en ./dist (ruta raíz /)
npm run build:gh-pages # Compilación con ruta base para GitHub Pages
npm run preview        # Vista previa de la compilación en el puerto 3000
```

## Publicación en GitHub Pages

1. Sube los cambios a la rama `main` del repositorio `ximosa/desarrollador-web-freelance`.
2. En GitHub, entra en **Settings → Pages**.
3. En **Build and deployment → Source**, selecciona **GitHub Actions**.
4. El flujo `.github/workflows/deploy.yml` compilará automáticamente el sitio con `GITHUB_PAGES=true` y lo publicará en `https://ximosa.github.io/desarrollador-web-freelance/`.
