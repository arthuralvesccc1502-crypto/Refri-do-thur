let items = document.querySelectorAll('.item');
let next = document.getElementById('next');
let prev = document.getElementById('prev');

let active = 0;

function loadShow() {
    
    items.forEach(item => {
        item.classList.remove('active');
    });

    
    items[active].classList.add('active');
}

next.onclick = function() {
    if (active + 1 < items.length) {
        active = active + 1;
    } else {
        active = 0; 
    }
    loadShow();
}

// Botão Anterior
prev.onclick = function() {
    if (active - 1 >= 0) {
        active = active - 1;
    } else {
        active = items.length - 1;
    }
    loadShow();
}