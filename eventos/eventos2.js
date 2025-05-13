const socket = new WebSocket('ws://localhost:8080');
const mensajeingresado = document.getElementById("mensajeingresado");
const send = document.getElementById("sendbtn");

function mostrarMensaje(contenido){
    let contenedordemensajes = document.getElementById("chat");
    let elementomensaje = document.createElement('p');
    elementomensaje.innerText = contenido;
    contenedordemensajes.appendChild(elementomensaje);
}
send.onclick = function(){
    let mensaje = mensajeingresado.value;
    mostrarMensaje(mensaje);
    socket.send(mensaje);
};

socket.onmessage = function(event){
    let mensaje = event.data;
    mostrarMensaje(mensaje);
}