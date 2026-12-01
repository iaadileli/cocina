# Cocina

Recetas propias, intentos y notas (de texto y de audio). La cocina tailandesa es una sección con su ruta, sus salsas y sus regiones.

- Contenido: `recetas.js` (generales, en gramos y escalables) y `datos-tailandia.js`.
- Intentos y notas: en el navegador (localStorage; el audio en IndexedDB) y, si entras con Google, en Firestore (`users/{uid}/intentos` y `users/{uid}/audios`; reglas en `firestore.rules`).
- Pruebas: `npm run probar` (o `URL=https://iaadileli.github.io/cocina/ npm run probar`).
