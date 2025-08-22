# Amigo Secreto 🎁

Aplicación web simple en **HTML, CSS y JavaScript** para agregar nombres de amigos a una lista y sortear aleatoriamente al “amigo secreto”.

(https://github.com/Cocobolo0/Challenge_Amigo_Secreto_Oracle_ONE.git)


## 📦 Estructura
.
├─ index.html
├─ style.css
├─ app.js
└─ assets/
├─ amigo-secreto.png
└─ play_circle_outline.png


## ✅ Características
- Agregar nombres con validación (no vacíos).
- Lista visible y actualizada.
- Sorteo aleatorio y resultado en pantalla.
- Soporte para presionar **Enter** al escribir un nombre (opcional).

## 🛠 Requisitos
- Solo un navegador moderno. Sin dependencias ni build.

## ▶️ Uso
1. Abrir `index.html` (o la URL de GitHub Pages).
2. Escribir un nombre → **Añadir** (o Enter).
3. Click en **Sortear amigo**.

## 🧠 Cómo funciona
- `app.js` mantiene un arreglo `amigos`.
- `agregarAmigo()`:
  - Lee `#amigo`, valida, agrega con `.push()`, limpia input y renderiza `#listaAmigos`.
- `sortearAmigo()`:
  - Verifica que `amigos.length > 0`.
  - Selecciona un índice con `Math.random()` + `Math.floor()`.
  - Muestra el ganador en `#resultado`.

## 🔗 Integración HTML
Asegúrate de tener este script en `index.html`:
<script src="./app.js" defer></script>

♿ Accesibilidad
#resultado usa aria-live="polite" para anunciar el ganador.

La lista tiene role="list" (según tu HTML).

🧪 Pruebas rápidas
Agrega 2–3 nombres y sortea.

Abre la consola si algo no funciona (F12 → Console).

🧭 Roadmap
Evitar duplicados (case-insensitive).

Eliminar/editar nombres.

Persistencia con localStorage.

Botón para reiniciar lista/resultado.
