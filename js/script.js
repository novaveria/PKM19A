
//toggle class active
const navbarNav = document.querySelector('.navbar-nav');

//ketika hamburger menu di klik
document.querySelector('#hamburger-menu').onclick = () => {
    navbarNav.classList.toggle('active');
};

//ketika klik selain hamburger dan navbar untuk menghilangkan navbar
const hamburger = document.querySelector('#hamburger-menu');
document.addEventListener('click', function(e){
    if(!hamburger.contains(e.target) && !navbarNav.contains(e.target)){
        navbarNav.classList.remove('active');
    }
});

//ketika discroll navbar memiliki warna

window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 30) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

//untuk #about
function revealDescOnScroll() {
    const desc = document.querySelector('.desc');
    if (!desc) return;
    const rect = desc.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < windowHeight - 100) {
        desc.classList.add('active');
    } else {
        desc.classList.remove('active');
    }
}

window.addEventListener('scroll', revealDescOnScroll);
window.addEventListener('DOMContentLoaded', revealDescOnScroll);

//untuk buah card
function revealBuahOnScroll() {
    const buahSection = document.querySelector('.daftar-buah');
    if (!buahSection) return;
    const rect = buahSection.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < windowHeight - 100) {
        buahSection.classList.add('active');
    } else {
        buahSection.classList.remove('active');
    }
}

window.addEventListener('scroll', revealBuahOnScroll);
window.addEventListener('DOMContentLoaded', revealBuahOnScroll);


// ...existing code...

function revealHeaderOnScroll() {
    const header = document.querySelector('header');
    if (!header) return;
    const rect = header.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < windowHeight - 100) {
        header.classList.add('active');
    } else {
        header.classList.remove('active');
    }
}

function revealCallingOnScroll() {
    const calling = document.querySelector('.calling');
    if (!calling) return;
    const rect = calling.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < windowHeight - 100) {
        calling.classList.add('active');
    } else {
        calling.classList.remove('active');
    }
}

window.addEventListener('scroll', revealHeaderOnScroll);
window.addEventListener('DOMContentLoaded', revealHeaderOnScroll);

window.addEventListener('scroll', revealCallingOnScroll);
window.addEventListener('DOMContentLoaded', revealCallingOnScroll);

// ...existing code...

//utk bagian produk
function revealContainerListsOnScroll() {
    const lists = document.querySelectorAll('.container-list');
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    lists.forEach(list => {
        const rect = list.getBoundingClientRect();
        if (rect.top < windowHeight - 100) {
            list.classList.add('active');
        } else {
            list.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', revealContainerListsOnScroll);
window.addEventListener('DOMContentLoaded', revealContainerListsOnScroll);

//utk produk
function revealProductOnScroll() {
    const product = document.querySelector('.container-product');
    if (!product) return;
    const rect = product.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < windowHeight - 100) {
        product.classList.add('active');
    } else {
        product.classList.remove('active');
    }
}

window.addEventListener('scroll', revealProductOnScroll);
window.addEventListener('DOMContentLoaded', revealProductOnScroll);