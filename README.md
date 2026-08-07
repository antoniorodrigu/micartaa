# 💖 Sorpresa Especial para Mika

Una página web romántica, elegante, animada y totalmente funcional creada como un detalle especial para Mika. Diseñada específicamente para funcionar de manera estática y publicarse fácilmente en **GitHub Pages**.

---

## 📁 Estructura del Proyecto

```text
mika-sorpresa/
│
├── index.html               # Estructura principal de la sorpresa
├── styles.css               # Estilos románticos, animación de la carta y efectos visuales
├── script.js                # Lógica del contador, sobre, música, partículas y animaciones
├── README.md                # Guía de uso y publicación en GitHub Pages
├── .nojekyll                # Archivo para asegurar la carga correcta de assets en GitHub Pages
│
└── assets/
    ├── images/              # ImágenesWebP de fondo, sobre y elementos decorativos
    │   ├── background-romantic.webp
    │   ├── envelope.webp
    │   └── decorative-heart.webp
    ├── audio/               # Canción de fondo en formato MP3
    │   └── romantic-song.mp3
    └── icons/               # Favicon del sitio
        └── favicon.png
```

---

## ⚙️ Cómo Personalizar el Sitio

### 1. Cambiar la Fecha del Contador Romántico
Abre el archivo `script.js` y modifica la constante en las primeras líneas:

```javascript
// Cambia esta fecha por el día en que empezaron a hablar (Formato: YYYY-MM-DDTHH:mm:ss)
const START_DATE = "2026-08-01T00:00:00";
```

### 2. Colocar la Canción de Fondo
Agrega tu archivo de audio en formato `.mp3` en la siguiente carpeta:

```text
assets/audio/romantic-song.mp3
```

> **Nota:** Si aún no has agregado el archivo `romantic-song.mp3`, la página cuenta con un **sintetizador armónico automático** usando la API de Web Audio para reproducir una melodía ambient dulce y romántica sin romper la experiencia.

### 3. Editar la Carta
Si deseas ajustar el contenido de la carta romántica, abre `index.html` y ubica la sección `<div class="letter-content">`. Puedes editar los párrafos directamente entre las etiquetas `<p>`.

---

## 🚀 Cómo Publicar en GitHub Pages (Paso a Paso)

Sigue estos sencillos pasos para publicar la sorpresa y obtener un enlace web compartible:

1. **Crear un Repositorio en GitHub**:
   - Entra en [GitHub](https://github.com/) e inicia sesión.
   - Haz clic en el botón **New** (Nuevo Repositorio).
   - Nómbralo por ejemplo: `para-mika` o `sorpresa-mika`.
   - Asegúrate de dejarlo en **Public**.
   - Haz clic en **Create repository**.

2. **Subir los Archivos**:
   - Arrastra todos los archivos de esta carpeta (`index.html`, `styles.css`, `script.js`, `README.md`, `.nojekyll`, y la carpeta `assets/`) dentro del repositorio.
   - Haz clic en **Commit changes** (Guardar cambios) en la rama `main`.

3. **Activar GitHub Pages**:
   - En tu repositorio de GitHub, entra en la pestaña **Settings** (Configuración).
   - En el menú lateral izquierdo, selecciona **Pages**.
   - En la sección **Build and deployment** -> **Source**, elige **Deploy from a branch**.
   - En **Branch**, selecciona `main` y la carpeta `/ (root)`.
   - Haz clic en **Save** (Guardar).

4. **Obtener el Enlace**:
   - Espera de 1 a 2 minutos. GitHub generará un enlace similar a:
     `https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/`
   - ¡Copia ese enlace y envíaselo a Mika!

---

## 🔄 Cómo Actualizar la Web Después de Publicarla

Si en algún momento deseas cambiar el texto, la fecha o la música:
1. Edita los archivos en tu computadora.
2. Entra a tu repositorio en GitHub y sube los archivos modificados reemplazando los anteriores.
3. GitHub Pages actualizará el sitio automáticamente en 1 o 2 minutos.

---

*Hecho con mucho cariño para Mika.* ✨
