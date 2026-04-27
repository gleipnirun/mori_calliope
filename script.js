// Smooth Reveal on Scroll
window.addEventListener('scroll', reveal);

function reveal() {
    var reveals = document.querySelectorAll('.reveal');
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var revealTop = reveals[i].getBoundingClientRect().top;
        var revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            reveals[i].classList.add('active');
        }
    }
}

// Cursor Aura Effect
const cursor = document.querySelector('.cursor-aura');
document.addEventListener('mousemove', (e) => {
    // Efek aura mengikuti mouse secara halus
    cursor.style.cssText = `
        left: ${e.clientX}px;
        top: ${e.clientY}px;
    `;
});

// Tambahkan CSS untuk cursor aura secara dinamis
const style = document.createElement('style');
style.innerHTML = `
    .cursor-aura {
        position: fixed;
        width: 200px;
        height: 200px;
        background: radial-gradient(circle, rgba(177, 18, 38, 0.15) 0%, rgba(255, 79, 163, 0) 70%);
        border-radius: 50%;
        pointer-events: none;
        transform: translate(-50%, -50%);
        z-index: 1;
        transition: width 0.3s, height 0.3s;
    }
`;
document.head.appendChild(style);

// Form Submission (Simulasi)
const form = document.querySelector('.contact-form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Incantation received. The Reaper will answer shortly.');
    form.reset();
});