// ==============================
// Scroll suave para el menú
// ==============================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const destino = document.querySelector(this.getAttribute("href"));

        destino.scrollIntoView({

            behavior:"smooth"

        });

    });

});

// ==============================
// Cambiar color del menú
// ==============================

window.addEventListener("scroll",()=>{

    const navbar=document.querySelector(".navbar");

    if(window.scrollY>80){

        navbar.style.background="#111";

    }

    else{

        navbar.style.background="rgba(0,0,0,.45)";

    }

});

// ==============================
// Animación de aparición
// ==============================

const elementos=document.querySelectorAll("section");

const mostrar=()=>{

    elementos.forEach(seccion=>{

        const posicion=seccion.getBoundingClientRect().top;

        const pantalla=window.innerHeight;

        if(posicion< pantalla-100){

            seccion.classList.add("mostrar");

        }

    });

}

window.addEventListener("scroll",mostrar);

mostrar();