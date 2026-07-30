// Navbar

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if(window.scrollY > 50){

        navbar.classList.add("navbar-scroll");

    }else{

        navbar.classList.remove("navbar-scroll");

    }

});

// Animaciones

AOS.init({

    duration:900,

    once:true,

    offset:120,

});