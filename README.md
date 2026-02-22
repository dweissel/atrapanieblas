# 💧 Atrapanieblas Copiapó

Calculadora y guía de diseño para sistemas de captación de niebla (camanchaca) y agua de lluvia en techos domésticos de Copiapó, Atacama.

## ¿Qué incluye?

- Calculadora interactiva de captación (niebla + lluvia)
- Dimensionamiento de cisterna, cobertura y costo estimado
- Guía de componentes del sistema
- Guía de instalación paso a paso
- **Exportación a PDF** del cálculo personalizado
- Modo oscuro / modo claro

---

## 🚀 Cómo publicar en Vercel (5 minutos, gratis)

### Opción A — Subir carpeta directamente

1. Ve a [vercel.com](https://vercel.com) y crea una cuenta gratuita
2. En el dashboard, haz clic en **"Add New → Project"**
3. Elige **"Import from local folder"** o arrastra esta carpeta
4. Vercel detecta Vite automáticamente — clic en **Deploy**
5. ¡Listo! Tu URL estará lista en ~1 minuto

### Opción B — Via GitHub (recomendado para actualizaciones)

1. Sube esta carpeta a un repositorio de GitHub
2. Ve a [vercel.com](https://vercel.com) → **"Add New → Project"**
3. Importa el repositorio de GitHub
4. Clic en **Deploy**
5. Cada `git push` actualizará la web automáticamente

### Opción C — Netlify

1. Ve a [netlify.com](https://netlify.com)
2. Arrastra la carpeta **`dist/`** (después de `npm run build`) al dashboard
3. ¡Publicado!

---

## 🔧 Desarrollo local

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo (http://localhost:5173)
npm run dev

# Construir para producción
npm run build

# Vista previa de producción
npm run preview
```

---

## 🗂 Estructura del proyecto

```
atrapanieblas/
├── index.html          # Entrada HTML
├── package.json        # Dependencias
├── vite.config.js      # Config de Vite
├── public/
│   └── favicon.svg     # Ícono
└── src/
    ├── main.jsx        # Punto de entrada React
    └── App.jsx         # Componente principal (toda la app)
```

---

## 📦 Dependencias

- **React 18** — Interfaz reactiva
- **Vite 5** — Empaquetador rápido
- **jsPDF** — Exportación a PDF en el navegador

---

## 📄 Exportación PDF

El botón "Exportar PDF" genera un informe completo A4 con:
- Los parámetros ingresados por el usuario
- Todos los resultados calculados
- Tabla de dimensionamiento recomendado
- Descripción de cada componente
- Guía de instalación paso a paso

El PDF se descarga directamente en el navegador, sin servidores.

---

## 🌍 Sugerencias para extender

- Agregar más ciudades del norte de Chile (Antofagasta, Iquique, Vallenar)
- Versión en inglés para replicar en otros países
- Formulario de contacto / comunidad
- Mapa de zonas de niebla en Chile

---

*Proyecto de código abierto. Libre para usar, compartir y mejorar.*
