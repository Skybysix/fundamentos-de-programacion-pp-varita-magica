//1
document.addEventListener("click", function(event){
    console.log("Has hecho click");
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

        imagen.src = getRandom(rutaDeImagenes);

    });
}

//2.2
const parrafos = document.querySelectorAll("p");
for (const p of parrafos){
    p.addEventListener("click", function(){
        p.style.backgroundColor = getRandom(colors);
        p.style.color = getRandom(colors);
    })
};

//2.3
const secciones = document.querySelectorAll("article, section");
for (const section of secciones){
    section.addEventListener("click", function(){
        section.style.backgroundColor = getRandom(colors);
        section.style.color = getRandom(colors);
    })
};

//3.1
document.querySelectorAll("img");
for (const imagen of imagenes){

    let srcOriginal;

    imagen.addEventListener("mouseenter", function(){
        srcOriginal = imagen.src;
        imagen.setAttribute("src", "assets/abracadabra.gif");
    });

    imagen.addEventListener("mouseleave", function(){
        imagen.src = srcOriginal;
    });
};

//3.2
document.querySelectorAll("p");
for (const p of parrafos){

    let colorFondoOriginal;
    let colorTextoOriginal;

    p.addEventListener("mouseenter", function(){
        colorFondoOriginal = p.style.backgroundColor;
        colorTextoOriginal = p.style.color;

        p.style.backgroundColor = getRandom(colors);
        p.style.color = getRandom(colors);
    });

    p.addEventListener("mouseleave", function(){
        p.style.backgroundColor = colorFondoOriginal;
        p.style.color = colorTextoOriginal;
    });
};

//3.3
document.querySelectorAll("article,section");
for (const section of secciones){

    let colorOriginal;

    section.addEventListener("mouseenter", function(){
        colorOriginal = section.style.backgroundColor;
        section.style.backgroundColor = getRandom(colors);
    });

    section.addEventListener("mouseleave", function(){
        section.style.backgroundColor = colorOriginal;
    });
};

//4
const getRandom = (array) => {
    const randomIndex = Math.floor(Math.random() * array.length);
    return array[randomIndex];
};

const colors = ["#264653", "#2A9D8F", "#E9C46A", "#F4A261", "#E76F51"];

console.log(getRandom(colors));

//Los ejercicios 5 y 6 están implementados en el array del ejercicio 4 (el array) y en los 2.2, 2.3, 3.2 y 3.3 (los eventos de los párrafos y secciones).