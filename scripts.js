//1
document.addEventListener ("click", function(){
    console.log ("Has hecho click");
    event.preventDefault();
});


//2.1
const imagenes = document.querySelectorAll("img");

const rutaDeImagenes = [
    "assets/magic-1.gif",
    "assets/magic-2.gif",
    "assets/magic-3.gif"
];

for (const imagen of imagenes) {
    imagen.addEventListener("click", function() {

        const numeroAleatorio = Math.floor(Math.random() * rutaDeImagenes.length);
        imagen.src = rutaDeImagenes[numeroAleatorio];

    });
}

//2.2
const parrafos = document.querySelectorAll("p");
for (const p of parrafos){
    p.addEventListener("click", function(){
        p.style.backgroundColor = "pink";
        p.style.color = "Darkblue";
    })
};

//2.3
const secciones = document.querySelectorAll("section");
for (const section of secciones){
    section.addEventListener("click", function(){
        section.style.backgroundColor = "red";
        section.style.color = "green";
    })
};