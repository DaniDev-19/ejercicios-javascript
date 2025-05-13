const elementoSegundos = parseInt(document.getElementById("tiempoelegido").value, 10);
const elementotextoAlarma = document.getElementById("textoalarma");
const elementoSonido = document.getElementById("audioalarma");

function comenzarTiempo(){
    setTimeout(tiempoCumplido, elementoSegundos);

}

function tiempoCumplido(){
    elementotextoAlarma.style.color = "red";
    elementoSonido.play();
}

function comenzarReloj(){
    setInterval(tictac, 1000);
}

function tictac(){
    const tiempoActual = new Date();
    const hora = String(tiempoActual.getHours()).padStart(2,"0");
    const minutos = String(tiempoActual.getMinutes()).padStart(2,"0");
    const segundos = String(tiempoActual.getSeconds()).padStart(2,"0");
    const textoHora = hora + ":" + minutos + ":" + segundos;
    elementotextoAlarma.textContent = textoHora;
}
