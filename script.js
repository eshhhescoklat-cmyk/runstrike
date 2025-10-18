// === RunStrike Product Slider ===
const slider = document.querySelector('.product-slider');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

nextBtn.addEventListener('click', () => {
    slider.scrollBy({ left: 350, behavior: 'smooth' });
});

prevBtn.addEventListener('click', () => {
    slider.scrollBy({ left: -350, behavior: 'smooth' });
});
