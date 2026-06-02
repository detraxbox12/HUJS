# Gestor de Productos

Aplicación web que permite agregar, eliminar y sincronizar productos usando JavaScript.

## Archivos

- `index.html` — la página web
- `app.js` — la lógica del programa
- `db.json` — la base de datos local

## Cómo ejecutarlo

1. Instala JSON Server (solo la primera vez):
```
npm install -g json-server
```

2. Abre la terminal en la carpeta del proyecto y ejecuta:
```
json-server --watch db.json
```

3. Abre `index.html` en el navegador

## Qué hace la aplicación

- Agregar productos con nombre, precio y descripción
- Eliminar productos de la lista
- Guarda los datos aunque recargues la página (LocalStorage)
- Sincroniza los datos con un servidor local (JSON Server)

## Conceptos usados

- Variables con `let` y `const`
- Objetos y arrays
- Manipulación del DOM con `createElement`, `appendChild` y `removeChild`
- LocalStorage para guardar datos en el navegador
- Fetch API con `GET`, `POST` y `DELETE`
- Validación de datos
- `async/await` para manejar las peticiones al servidor