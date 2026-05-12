const btnPedido = document.getElementById("btn-pedido");
const statusContainer = document.getElementById("status-container");

//funcion para agregar un nuevo estado a la pantalla cada vez que se llame
function agregarEstado(mensajeDeTexto) {
  const etiquetaNueva = document.createElement("p"); //fabricamos una etiqueta de párrafo (p) nueva
  etiquetaNueva.innerText = `${mensajeDeTexto}`; //escribimos el mensaje dentro de la etiqueta
  statusContainer.appendChild(etiquetaNueva); // pegamos la etiqueta en el contenedor para que se vea en la página
}

// logica aleatoria: 80% éxito y 20% error
const statusPedido = () =>
  Math.random() < 0.8 ? "Pedido recibido ✅" : "Error al recibir el pedido ❌"; //operador ternario

// funcion de promesas para el proceso de realizar el pedido
function realizarPedido() {
  return new Promise((resolve, reject) => {
    agregarEstado("Enviando orden a la cocina...");

    setTimeout(() => {
      const resultado = statusPedido(); // llamamos a la función que nos da un resultado aleatorio de éxito o error **
      //*                              //si el resultado es positivo, resolvemos y si no lo rechazamos (reject)
      resultado === "Pedido recibido ✅"
        ? resolve(resultado)
        : reject(resultado);
    }, 3000);
  });
}
// funciones de promesas para cada paso del proceso de entrega (cada una tarda 3 segundos en resolverse)
function entregarBebida() {
  return new Promise((resolve) => {
    // esta función siempre se resuelve, no hay error posible
    setTimeout(() => {
      resolve("Bebida entregada 🥤");
    }, 3000);
  });
}

function entregarPizza() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Pizza entregada 🍕");
    }, 3000);
  });
}

function entregarPostre() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Postre entregado 🍰");
    }, 3000);
  });
}

// función asíncrona que maneja todo el proceso de completar el pedido (encadenacion de promesas con async/await)
// gracias a async/await, el código se lee de manera secuencial, como si fuera sincrónico
// aunque en realidad cada paso es una operación asíncrona que puede tardar un tiempo en completarse
async function completarPedido() {
  btnPedido.disabled = true;
  // esta función se ejecuta cuando hacemos clic en el botón
  statusContainer.innerHTML = ""; // limpiamos lo que haya en pantalla antes de empezar

  try {
    // intentar recibir el pedido
    const paso1 = await realizarPedido();
    agregarEstado(paso1); // si el pedido se recibió correctamente, mostramos el mensaje y seguimos con el proceso

    // seguimos con la entrega de la bebida, la pizza y el postre, cada una esperando a que la anterior se complete
    const paso2 = await entregarBebida();
    agregarEstado(paso2);

    const paso3 = await entregarPizza();
    agregarEstado(paso3);

    const paso4 = await entregarPostre();
    agregarEstado(paso4);

    agregarEstado("¡Disfruta tu comida de Ily! ✨"); // mensaje final si todo salió bien
  } catch (error) {
    agregarEstado(`AVISO: ${error}`); // si hubo un error en cualquier paso del proceso, lo atrapamos aquí y mostramos el mensaje de error
  }
btnPedido.disabled = false;
// asignamos la función completarPedido al evento de clic del botón,
//*                                     para que se ejecute cada vez que el usuario haga clic en Realizar Pedido
}
btnPedido.onclick = completarPedido;