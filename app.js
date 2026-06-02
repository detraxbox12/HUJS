// Variables globales 

// URL de nuestro servidor local (JSON Server)
const API_URL = "http://localhost:3000/productos";

// Array donde guardamos todos los productos en memoria
let productos = [];

// Referencia a los elementos del HTML que vamos a usar
const inputNombre = document.getElementById("inputNombre");
const inputPrecio = document.getElementById("inputPrecio");
const inputDesc = document.getElementById("inputDesc");
const btnAgregar = document.getElementById("btnAgregar");
const btnSync = document.getElementById("btnSync");
const listaProductos = document.getElementById("listaProductos");
const mensaje = document.getElementById("mensaje");
const resultadoAPI = document.getElementById("resultadoAPI");



// Cargar datos del LocalStorage,Cuando la página carga, revisamos si ya había productos guardados y los mostramos.


function cargarProductos() {
  // localStorage.getItem devuelve texto (o null si no hay nada)
  const datos = localStorage.getItem("productos");

  if (datos !== null) {
    // JSON.parse convierte el texto de vuelta a un array
    productos = JSON.parse(datos);
    mostrarLista();
  }
}


// Guardar en LocalStorage

function guardarProductos() {
  // JSON.stringify convierte el array a texto para guardarlo
  localStorage.setItem("productos", JSON.stringify(productos));
}


//Validar los campos del formulario


function validarCampos(nombre, precio, desc) {
  if (nombre === "") {
    mostrarMensaje("Por favor escribe el nombre del producto.", "error");
    return false;
  }
  if (precio <= 0 || isNaN(precio)) {
    mostrarMensaje("El precio debe ser un número mayor a 0.", "error");
    return false;
  }
  if (desc === "") {
    mostrarMensaje("Por favor escribe una descripción.", "error");
    return false;
  }
  return true;
}


// Mostrar mensaje de éxito o error

function mostrarMensaje(texto, tipo) {
  mensaje.textContent = texto;
  mensaje.className = tipo === "exito" ? "exito" : "error";

  setTimeout(function () {
    mensaje.className = "";
    mensaje.textContent = "";
  }, 3000);
}

// Mostrar todos los productos en la lista

function mostrarLista() {
  listaProductos.innerHTML = "";

  if (productos.length === 0) {
    listaProductos.innerHTML = "<li>No hay productos todavía.</li>";
    return;
  }

  for (let i = 0; i < productos.length; i++) {
    let prod = productos[i];

    let li = document.createElement("li");
    li.innerHTML = `
      <span>
        <strong>${prod.nombre}</strong> — $${prod.precio} <br>
        <small>${prod.desc}</small>
      </span>
      <button class="btnEliminar" onclick="eliminarProducto(${i})">Eliminar</button>
    `;

    listaProductos.appendChild(li);
  }
}


// Agregar un producto nuevo, Guarda en LocalStorage Y en la API (POST)

async function agregarProducto() {
  const nombre = inputNombre.value.trim();
  const precio = Number(inputPrecio.value);
  const desc = inputDesc.value.trim();

  const esValido = validarCampos(nombre, precio, desc);
  if (!esValido) return;

  const nuevoProducto = {
    nombre: nombre,
    precio: precio,
    desc: desc
  };

  //enviar el producto a la API con POST
  try {
    const respuesta = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevoProducto)
    });

    if (!respuesta.ok) throw new Error("No se pudo guardar en la API");

    // La API nos devuelve el producto con el id que le asignó
    const productoGuardado = await respuesta.json();
    console.log("POST exitoso:", productoGuardado);

    // Guardamos en el array el producto con su id de la API
    productos.push(productoGuardado);

  } catch (error) {
    console.error("Error en POST:", error.message);
    // Si la API falla, igual guardamos localmente con un id temporal
    nuevoProducto.id = Date.now();
    productos.push(nuevoProducto);
  }

  // Guardamos en LocalStorage
  guardarProductos();

  // Actualizamos la lista en pantalla
  mostrarLista();

  mostrarMensaje("¡Producto agregado con éxito!", "exito");

  inputNombre.value = "";
  inputPrecio.value = "";
  inputDesc.value = "";
}



// Eliminar producto
// Borra del array, del LocalStorage y de la API (DELETE)

async function eliminarProducto(indice) {
  const prod = productos[indice];

  //  DELETE — eliminar en la API 
  try {
    const respuesta = await fetch(API_URL + "/" + prod.id, {
      method: "DELETE"
    });

    if (!respuesta.ok) throw new Error("No se pudo eliminar en la API");

    console.log("DELETE exitoso, id:", prod.id);

  } catch (error) {
    console.error("Error en DELETE:", error.message);
  }

  // Eliminamos del array local
  productos.splice(indice, 1);

  // Actualizamos LocalStorage
  guardarProductos();

  // Redibujamos la lista
  mostrarLista();

  mostrarMensaje("Producto eliminado.", "exito");
}


// Traer todos los productos de la API


async function obtenerDatosAPI() {
  resultadoAPI.textContent = "Cargando desde la API...";
  resultadoAPI.style.display = "block";

  try {
    const respuesta = await fetch(API_URL);

    if (!respuesta.ok) throw new Error("Error al conectar con el servidor");

    const datos = await respuesta.json();

    // Reemplazamos el array local con lo que viene de la API
    productos = datos;
    guardarProductos();
    mostrarLista();

    resultadoAPI.textContent = "✅ Se cargaron " + datos.length + " productos desde la API.";
    console.log("GET exitoso:", datos);

  } catch (error) {
    resultadoAPI.textContent = "❌ Error: " + error.message + "\n¿Está corriendo JSON Server?";
    console.error("Error en GET:", error);
  }
}


// Conectar los botones con las funciones

btnAgregar.addEventListener("click", agregarProducto);
btnSync.addEventListener("click", obtenerDatosAPI);


//  Al cargar la página, traer datos guardados

cargarProductos();