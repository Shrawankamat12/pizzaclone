// Navbar

let menu = document.querySelector('#menu-icon');
let Navbar = document.querySelector('.navbar');

menu.onclick = () => {
    Navbar.classList.toggle('active');
}

Window.onscroll = () => {
    Navbar.classList.remove('active');
}

// Dark mode 

let darkmode = document.querySelector('#darkmode');

darkmode.onclick = () => {
    if (darkmode.classList.contains('bx-moon')) {
        darkmode.classList.replace('bx-moon', 'bx-sun');
        document.body.classList.add('active');
    }
    else {
        darkmode.classList.replace('bx-sun', 'bx-moon');
        document.body.classList.remove('active');
    }
}

//Scroll Reveal

const Sr = ScrollReveal({
    origin: 'top',
    distance: '40px',
    duration: '2000',
    reset: true
});

Sr.reveal(`.home-text, .home-img, .about-img, .about-text, 
    .box, .s-box, .btn, .connect-text, .contact-box`, {
    interval: 200
})

