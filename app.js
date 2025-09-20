// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
//Variables
let nombres = [];

function agregarNombre(){
    if (validarNombre()){
      let input = document.getElementById('nombre');
    let nombre = input.value.trim();
    
        nombres.push(nombre);
        mostrarLista();
        input.value = "";
    }
}
 function validarNombre() {
 let nombre = document.getElementById("nombre").value.trim();
  if (nombre=== "") {
   alert("Ingresa un nombre válido.");
    return false;
  } 
  return true
}

function mostrarLista() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = ("");
    nombres.forEach(n => {
        let li = document.createElement('li');
        li.textContent = n;
        lista.appendChild(li);
    });
}
function elegirNombre() {
    if (nombres.length > 0) {
        let randomIndex = Math.floor(Math.random() * nombres.length);
        let ganador = nombres[randomIndex];
        document.getElementById('resultado').textContent = `El nombre elegido es: ${ganador}`;
    } else {
        document.getElementById('resultado').textContent = "No hay nombres en la lista.";
    }
}


