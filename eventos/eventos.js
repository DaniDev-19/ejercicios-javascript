const btn = document.getElementById("btn");
const div = document.getElementById("div");
const enlace = document.getElementById("enlace");
const campo = document.getElementById("campo");
const one = document.getElementById("btnone");
const menu = document.getElementById("menu");

btnone.addEventListener('mouseover', function(){
    menu.style.display = 'block';
})
btnone.addEventListener('mouseout', function(){
    menu.style.display = 'none';
})
document.addEventListener('mousemove', function(event){
    console.log('posicion x:'+ event.clientX + '- posicion Y:' + event.clientY);
})


function lock (event){
    event.preventDefault();
    alert("enlace deshabilitado");
};
function mostrarMensaje(event){
    alert(event.target);
    alert(event.currentTarget);
};

function tecla (event){
    if(event.keyCode < 48 || event.keyCode > 57){
        event.preventDefault();
    };
};
campo.addEventListener('keyup', function(event){
    console.log('Entrada del usuario:' + event.target.value);
});
campo.addEventListener('keypress', function(event){
    console.log('caracter ingresado:' + event.key);
});

div.addEventListener('click', mostrarMensaje);
enlace.addEventListener('click', lock);
campo.addEventListener('keydown', tecla);
