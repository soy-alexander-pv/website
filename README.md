# Gis City · Web de Alexander Pomalaza

Web estática (HTML, CSS y JavaScript), lista para publicar en **GitHub Pages**.

## Estructura

```
gis-city/
├── index.html              ← la página (todas las pestañas)
├── .nojekyll               ← indica a GitHub que publique los archivos tal cual
├── assets/
│   ├── css/styles.css      ← estilos y animaciones
│   ├── js/main.js          ← pestañas, animaciones, filtros y registro
│   └── img/
│       ├── alexander.jpg        ← tu foto
│       ├── favicon.png / favicon-64.png ← ícono del planeta (pestaña)
│       ├── apple-touch-icon.png ← icono al guardar la web en el celular
│       └── og-image.jpg         ← imagen que aparece al compartir el enlace
└── extras/
    └── google-apps-script.gs ← código para Google Sheets (no lo usa la web)
```

## 1. Publicar en GitHub Pages

1. En GitHub, crea un repositorio **público**.
   - Si lo llamas `TU-USUARIO.github.io`, la web quedará en `https://TU-USUARIO.github.io`.
   - Con cualquier otro nombre (por ejemplo `gis-city`), quedará en `https://TU-USUARIO.github.io/gis-city`.
2. Sube **el contenido** de esta carpeta (no la carpeta en sí): `index.html`, `.nojekyll`, `assets/`, `extras/`, `README.md`.
   El archivo `.nojekyll` está oculto en algunos sistemas; asegúrate de subirlo también.
3. Ve a **Settings → Pages**. En *Build and deployment* elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`. Guarda.
4. Espera uno o dos minutos y abre la URL que te muestra GitHub.

**Vista previa al compartir:** en `index.html`, busca `TU-USUARIO.github.io` y escribe tu URL real (incluye `/gis-city` si usaste ese nombre de repositorio).

## 2. Conectar el registro con Google Sheets

1. En Google Drive, crea una hoja de cálculo llamada **Gis City – Urbanitos**.
2. Menú **Extensiones → Apps Script**. Borra lo que haya, pega el contenido de `extras/google-apps-script.gs` y guarda.
3. (Opcional) En `LINK_RECURSOS_EXTRA` pega el enlace de tu carpeta de Drive con los recursos extra. Así, cada urbanito nuevo recibe un correo de bienvenida con ese enlace.
4. Pulsa **Implementar → Nueva implementación → Aplicación web**:
   - *Ejecutar como:* **Yo**
   - *Quién tiene acceso:* **Cualquier usuario**
5. Autoriza los permisos (Google mostrará una advertencia porque el script es tuyo y no está verificado: *Configuración avanzada → Ir a…*).
6. Copia la **URL de la aplicación web** (termina en `/exec`).
7. En `assets/js/main.js`, pégala en la primera línea de configuración:
   ```js
   const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/XXXX/exec";
   ```
8. Sube el cambio a GitHub y haz un registro de prueba desde la web publicada. La fila debería aparecer en la pestaña **Urbanitos**.

> Si más adelante editas el script, usa **Implementar → Gestionar implementaciones → Editar → Nueva versión** para que la URL siga siendo la misma.

Para abrirlo en Excel: en Google Sheets, **Archivo → Descargar → Microsoft Excel (.xlsx)**.

## 3. Añadir una guía gratuita (PDF en Google Drive)

Los PDF viven en tu carpeta de Drive **Recursos Urbanitos(as)**, compartida como "Cualquier persona que tenga el vínculo · Lector".

1. Sube el PDF a esa carpeta. Hereda el permiso público.
2. Haz clic derecho en el PDF → **Compartir → Copiar vínculo**. Tendrá la forma `https://drive.google.com/file/d/ID/view`.
3. En `index.html`, busca `GUÍAS GRATUITAS`, copia un bloque `<a class="lm">…</a>` completo y pégalo debajo del último.
4. Cambia el enlace (`href`), el título de la portada, el título, la descripción, las 3 viñetas y las etiquetas.
5. Sube el cambio a GitHub.

Los recursos **extra solo para urbanitos** van en otra carpeta de Drive, que se envía por correo (ver `LINK_RECURSOS_EXTRA` en el script). No los enlaces en la web.

## 4. Añadir un curso recomendado

En la pestaña Cursos, copia un bloque `<article class="ccard">…</article>` completo, pégalo debajo y cambia el título, quién lo imparte, la duración, el certificado, la descripción y el enlace de **Ir al curso**.

## 5. Probar en tu computadora

Abre `index.html` con doble clic. Todo funciona igual que en la web publicada, salvo la vista previa al compartir el enlace.
