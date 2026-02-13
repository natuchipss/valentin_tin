const botonNo = document.getElementById("no");
const botonSi = document.getElementById("si");
const mensaje = document.getElementById("mensaje");

let tamaño = 18;

botonNo.addEventListener("mouseover", function(){

    const maxX = window.innerWidth - botonNo.offsetWidth;
    const maxY = window.innerHeight - botonNo.offsetHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    botonNo.style.position = "fixed";
    botonNo.style.left = x + "px";
    botonNo.style.top = y + "px";

    tamaño += 4;
    botonSi.style.fontSize = tamaño + "px";
    botonSi.style.padding = (15 + tamaño/4) + "px " + (30 + tamaño/2) + "px";
});

botonSi.addEventListener("click", function(){
    document.querySelector("h1").style.display = "none";
    botonNo.style.display = "none";
    botonSi.style.display = "none";
    mensaje.style.display = "block";
});
