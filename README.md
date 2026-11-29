# Portafolio — Backend Developer

Sitio estático personal. HTML/CSS/JS puro, sin dependencias.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub (p. ej. `portafolio`)
2. Vincula el repo local:
   ```bash
   git remote add origin https://github.com/<tu-usuario>/portafolio.git
   git checkout -b main
   git add .
   git commit -m "feat: portafolio inicial"
   git push -u origin main
   ```
3. En GitHub: **Settings > Pages > Branch: main / root (/)** → Save
4. En ~1 minuto tu sitio estará en:
   `https://<tu-usuario>.github.io/portafolio/`

## Personalizar

- Edita `index.html` para cambiar textos, proyectos y links
- Reemplaza `assets/img/profile.jpg` con tu foto real
- Colores en `css/styles.css` bajo `:root { --accent: ... }`
