# Proyecto: Lectura-HTML

Breve sitio web estático creado como ejercicio sobre el cantante The Weeknd. Contiene páginas sencillas en HTML y un archivo CSS para estilos básicos.

## Características
- Sitio estático con HTML y CSS.
- Páginas incluidas: `index.html`, `Ambuns.html`, `conciertos.html`.
- Archivo de estilos: `Paginas/styles.css` (diseño responsivo básico para imágenes y tipografía).

## Estructura

- Paginas/
  - index.html
  - Ambuns.html
  - conciertos.html
  - styles.css

## Cómo ejecutar / desplegar

Opciones locales (rápido):

- Abrir directamente: doble clic en `Paginas/index.html` para abrir en el navegador.
- Servidor sencillo con Python (recomendado para evitar problemas de rutas):

  1. Abrir una terminal.
  2. Navegar al directorio `Paginas`:

     ```sh
     cd Paginas
     ```

  3. Ejecutar el servidor (Python 3):

     ```sh
     python -m http.server 8000
     ```

  4. Abrir `http://localhost:8000` en el navegador.

- Usar la extensión Live Server en VS Code: abrir `Paginas/index.html` y pulsar "Go Live".

Despliegue en GitHub Pages:

1. Subir el repositorio a GitHub.
2. En la configuración del repositorio, activar GitHub Pages y seleccionar la carpeta `Paginas/` como fuente (o `main` branch / `root` si moviste los archivos).

## Notas
- Este es un proyecto educativo/sencillo; si quieres, puedo añadir mejoras visuales, estructura de navegación o convertirlo en una pequeña SPA.

---
Creado por Oswaldo — Proyecto de práctica HTML/CSS.
