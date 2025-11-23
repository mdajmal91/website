// Add smooth scrolling to header links
document.querySelectorAll('header ul li a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').slice(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Add placeholder focus effect
const searchInput = document.querySelector('main input');

searchInput.addEventListener('focus', () => {
    searchInput.style.backgroundColor = '#ffcdd2';
});

searchInput.addEventListener('blur', () => {
    searchInput.style.backgroundColor = '#fff';
});

// Add dynamic text effect
const textElement = document.querySelector('main p');
const text = "Discover the best food & drinks in Bhopal";
let index = 0;

function typeEffect() {
    if (index < text.length) {
        textElement.textContent += text.charAt(index);
        index++;
        setTimeout(typeEffect, 100);
    }
}

typeEffect();
