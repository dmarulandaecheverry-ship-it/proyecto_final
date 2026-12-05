# Habita Inmobiliaria — front-end

Abre `index.html` en el navegador (necesita internet para el CDN de Bootstrap 5).

## Estructura / cómo trasladarlo
- `index.html`: cada bloque comentado es un componente (TopNav, BottomNav, vistas).
- `css/styles.css`: tokens `--hb-*` y estilos; se copian tal cual a React, Vue, Angular o Flutter WebView.
- `js/app.js`: datos de ejemplo (`PROPS`), router `showView()`, componente `card()`, filtros y formulario. Cambia `PROPS` por tu API.
- Navegación: ambos menús usan `data-target`, y `showView()` sincroniza el estado activo.
