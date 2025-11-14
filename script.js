//----ARRAY ARTICULOS----
let articulos = [
  {
    codigo: 1,
    descripcion: "mouse Inalámbrico",
    precio: 25.99,
    tipo: "Periféricos",
  },
  {
    codigo: 2,
    descripcion: "teclado Mecánico",
    precio: 49.99,
    tipo: "Periféricos",
  },
  {
    codigo: 3,
    descripcion: "Monitor 24 pulgadas",
    precio: 179.99,
    tipo: "Electrónica",
  },
  {
    codigo: 4,
    descripcion: "Disco duro externo 1TB",
    precio: 89.99,
    tipo: "Electrónica",
  },
  {
    codigo: 5,
    descripcion: "Auriculares con micrófono",
    precio: 34.99,
    tipo: "Periféricos",
  },
  {
    codigo: 6,
    descripcion: "Cable HDMI 2m",
    precio: 12.99,
    tipo: "Accesorios",
  },
  {
    codigo: 7,
    descripcion: "Cargador USB-C",
    precio: 19.99,
    tipo: "Accesorios",
  },
  {
    codigo: 8,
    descripcion: "lámpara LED de escritorio",
    precio: 29.99,
    tipo: "Mobiliario",
  },
  {
    codigo: 9,
    descripcion: "Silla ergonómica",
    precio: 199.99,
    tipo: "Mobiliario",
  },
  {
    codigo: 10,
    descripcion: "webcam Full HD",
    precio: 69.99,
    tipo: "Electrónica",
  },
  {
    codigo: 11,
    descripcion: "Tarjeta de memoria 128GB",
    precio: 24.99,
    tipo: "Accesorios",
  },
  {
    codigo: 12,
    descripcion: "Base para laptop ajustable",
    precio: 39.99,
    tipo: "Mobiliario",
  },
  {
    codigo: 13,
    descripcion: "Router WiFi 6",
    precio: 129.99,
    tipo: "Electrónica",
  },
  {
    codigo: 14,
    descripcion: "Impresora multifuncional",
    precio: 249.99,
    tipo: "Electrónica",
  },
  {
    codigo: 15,
    descripcion: "smartwatch deportivo",
    precio: 59.99,
    tipo: "Electrónica",
  },
  {
    codigo: 16,
    descripcion: "Cámara de seguridad inalámbrica",
    precio: 99.99,
    tipo: "Electrónica",
  },
  {
    codigo: 17,
    descripcion: "Micrófono de condensador",
    precio: 74.99,
    tipo: "Periféricos",
  },
  {
    codigo: 18,
    descripcion: "Controlador MIDI",
    precio: 119.99,
    tipo: "Periféricos",
  },
  {
    codigo: 19,
    descripcion: "altavoz Bluetooth Portátil",
    precio: 45.99,
    tipo: "Electrónica",
  },
  {
    codigo: 20,
    descripcion: "Kit de herramientas para PC",
    precio: 18.99,
    tipo: "Accesorios",
  },
];

//----Apartado 1 filtrado de precio---------------------------------------------------------------------------------------------------------------------------

boton1.addEventListener("click", () => {
  //Declaramos las variables y les asignamos la entrada del usuario
  let tipo = document.getElementById("tipo").value;
  let precio = parseFloat(document.getElementById("numero").value);

  //Enviamos a consola la llamada a la función
  console.log(filtrarTipoPrecio(articulos, tipo, precio));
});

function filtrarTipoPrecio(articulos, tipo, precio) {
  //Filtramos la array por el tipo y el precio máximo y devolvemos el resultado
  return articulos.filter(
    (articulo) => articulo.tipo === tipo && articulo.precio <= precio
  );
}

//----Apartado 2 cambio de descripción-----------------------------------------------------------------------------------------------------

boton2.addEventListener("click", () => {
  //Enviamos a consola la llamada a la función
  console.log(modificarDescripcion(articulos));
});

function modificarDescripcion(articulos) {
  //Metodo map para transformar la array
  return articulos.map((articulo) => {
    return {
      ...articulo,
      descripcion:
        articulo.descripcion.charAt(0).toUpperCase() + //Primer carácter en mayuscula
        articulo.descripcion.slice(1).toLowerCase(), //El resto de la descripción en minuscula
    };
  });
}

//----Apartado 3 buscar con una cadena------------------------------------------------------------------------------------------------------------------

boton3.addEventListener("click", () => {
  //Declaramos la variable cadena y le asignamos la entrada del usuario en minuscula
  let cadena = document.getElementById("cadena").value.toLowerCase();

  //Enviamos a consola la llamada a la función
  console.log(buscarArticulos(articulos, cadena));
});

function buscarArticulos(articulos, cadena) {
  //Filtramos los articulos donde la descripción incluya la cadena
  return articulos.filter((articulo) =>
    articulo.descripcion.toLocaleLowerCase().includes(cadena)
  );
}

//----Apartado 4 cantidad de articulos por tipo y precio medio---------------------------------------------------------------------------------------------------

boton4.addEventListener("click", () => {
  //Declaramos la variable tipo y le asignamos la elección del usuario
  let tipo = document.getElementById("tipo2").value;

  //Enviamos a consola la llamada a la función
  console.log(precioMedioPorTipo(articulos, tipo));
});

function precioMedioPorTipo(articulos, tipo) {
  //Filtramos la array por el tipo de articulo
  let filtrada = articulos.filter((articulo) => articulo.tipo === tipo);

  let cantidad = filtrada.length;

  let precio = 0;

  //Para cada articulo en el array filtrado sumamos el precio
  for (let i = 0; i < filtrada.length; i++) {
    precio += filtrada[i].precio;
  }

  //Dividimos la suma de los precios entre la cantidad de articulos para obtener la media
  let precioMedio = precio / filtrada.length;
  //Redondeamos el precio
  precioMedio = Math.round(precioMedio * 100) / 100;

  return { cantidad: cantidad, preciomedio: precioMedio };
}

//----Apartado 5 odenar por precio-------------------------------------------------------------------------------------------------------------------------------
boton5.addEventListener("click", () => {
  
  let orden = document.getElementById("orden").value;

  console.log(ordenarPorPrecio(articulos, orden));
});

function ordenarPorPrecio(articulos, orden) {

  //Usamos sort para ordenar la array

  if (orden == "ascendente") {
    return articulos.sort((a, b) => {
      return a.precio - b.precio;
    });
  } else {
    return articulos.sort((a, b) => {
      return b.precio - a.precio;
    });
  }
}
