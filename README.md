# 🚀 Portafolio Profesional — Vue 3 + Vite

Portafolio profesional con diseño oscuro futurista.

## 📁 Estructura

```
src/
├── assets/styles/
│   ├── variables.css   🎨 Design tokens (colores, espaciados)
│   └── base.css        Reset global y clases utilitarias
├── components/
│   ├── layout/
│   │   ├── TheNavbar.vue
│   │   └── TheFooter.vue
│   ├── sections/
│   │   ├── HeroSection.vue
│   │   ├── ExperienceSection.vue
│   │   ├── TechStackSection.vue
│   │   ├── ProjectsSection.vue
│   │   └── ContactSection.vue
│   └── ui/
│       ├── BaseButton.vue
│       └── SectionDivider.vue
├── composables/
│   ├── useTypewriter.js
│   └── useReveal.js
├── data/
│   └── portfolio.js    ⭐ EDITA AQUÍ TUS DATOS
├── App.vue
└── main.js
```

## ✏️ Personalizar

**1. Tus datos** → `src/data/portfolio.js`
**2. Colores** → `src/assets/styles/variables.css`
**3. Foto real** → reemplaza el emoji en `HeroSection.vue`

## 🛠️ Comandos

```bash
npm install      # Instalar dependencias
npm run dev      # Servidor de desarrollo
npm run build    # Build para producción
npm run preview  # Preview del build
```

## 🚀 Deploy

- **Vercel**: `npx vercel` (recomendado)
- **Netlify**: sube la carpeta `/dist`
- **GitHub Pages**: activa gh-pages desde el repo
