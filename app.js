// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// Determinar el array amigos
let amigos = [];

// Función para agregar un amigo al array y actualizar la lista en pantalla
function agregarAmigo() {
  let input = document.getElementById("amigo");
  let amigo = input.value.trim();

  if (amigo === "") {
    alert("Por favor, inserte un nombre.");
    return;
  }

  amigos.push(amigo); // agregar el nombre al array
  input.value = ""; // limpiar campo 

  // actualizar la lista en pantalla
  let lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";  

  // recorrer el array y crear un elemento li por cada amigo
  for (let i = 0; i < amigos.length; i++) {
    let item = document.createElement("li");
    item.textContent = amigos[i];
    lista.appendChild(item);
  }

}

// Función para sortear un amigo secreto
// Esta función selecciona un amigo al azar del array y muestra el resultado en pantalla
function sortearAmigo() {
  if (amigos.length === 0) {
    alert("Primero agrega al menos un nombre");
    return;
  }

  let indiceAleatorio = Math.floor(Math.random() * amigos.length);
  let seleccionado = amigos[indiceAleatorio];

  document.getElementById("resultado").textContent =
    "El amigo secreto es: " + seleccionado + " 🎉";
}
