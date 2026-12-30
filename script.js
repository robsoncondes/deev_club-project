const prevButton = document.getElementById('prev');
const nextButton = document.getElementById('next');
const items = document.querySelectorAll('.item');
const dots = document.querySelectorAll('.dot');
const numberIndicator = document.querySelector('.numbers');
const list = document.querySelector('.list');

let active = 0;
const total = items.length;
let timer;

function update(direction) {


    document.querySelector('.item.active').classList.remove('active');
    document.querySelector('.dot.active').classList.remove('active');

    if(direction > 0) {
        active = active + 1;

        if(active === total) {
            active = 0;
        }
    } 
    else  if(direction < 0) {
        active = active - 1;

        if(active < 0) {
            active = total - 1;
        }
    }




    items[active].classList.add('active');
    dots[active].classList.add('active');


    numberIndicator.textContent = String(active + 1).padStart(2,'0');
}

clearInterval(timer)   
timer =setInterval(() => {
        update(1)
    }, 5000);


prevButton.addEventListener('click', () => {
    update(-1)
})

nextButton.addEventListener('click', () => {
    update(1)
})


function menuShow() {
    let menuMobile = document.querySelector('.mobile-menu');
    if (menuMobile.classList.contains('open')) {
        menuMobile.classList.remove('open');
        document.querySelector('.icon').src = "img/menu_white_36dp.svg";
    } else {
        menuMobile.classList.add('open');
        document.querySelector('.icon').src = "img/close_white_36dp.svg";
    }
}