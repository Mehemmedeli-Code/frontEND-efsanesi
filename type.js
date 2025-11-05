let index = 0;
const slides = document.querySelector('.slides');
const slideCount = document.querySelectorAll('.slide').length;

function showSlide() {
    index = (index + 1) % slideCount;
    slides.style.transform = `translateX(-${index * 100}%)`;
}

setInterval(showSlide, 2000);


function toggleLanguage() {
    const langBtn = document.querySelector('.lang-btn');
    if (langBtn.textContent.includes('EN')) {
        langBtn.innerHTML = '🌐 AZ';
    } else {
        langBtn.innerHTML = '🌐 EN';
    }
}
document.addEventListener('DOMContentLoaded', () => {
    const langBtn = document.querySelector('.lang-btn');

    langBtn.addEventListener('click', () => {
        if (langBtn.textContent.includes('EN')) {
            langBtn.textContent = '🌐 AZ';
        } else {
            langBtn.textContent = '🌐 EN';
        }
    });
});


document.addEventListener("DOMContentLoaded", () => {
    const heroData = [
        {
            img: "https://m.media-amazon.com/images/I/81p+xe8cbnL._AC_SL1500_.jpg",
            title: "Inception",
            imdb: "8.8"
        },
        {
            img: "https://m.media-amazon.com/images/I/71niXI3lxlL._AC_SL1500_.jpg",
            title: "The Dark Knight",
            imdb: "9.0"
        },
        {
            img: "https://m.media-amazon.com/images/I/91wZybHbm-L._AC_SL1500_.jpg",
            title: "Tenet",
            imdb: "7.3"
        },
        {
            img: "https://m.media-amazon.com/images/I/81d8u9Byr-L._AC_SL1500_.jpg",
            title: "Joker",
            imdb: "8.4"
        },
        {
            img: "https://m.media-amazon.com/images/I/91KkWf50SoL._AC_SL1500_.jpg",
            title: "Oppenheimer",
            imdb: "8.6"
        }
    ];

    let currentIndex = 0;
    const heroImage = document.getElementById("hero-image");
    const movieTitle = document.getElementById("movie-title");
    const imdbRating = document.getElementById("imdb-rating");
    const heroOverlay = document.getElementById("hero-overlay");

    setInterval(() => {
        currentIndex = (currentIndex + 1) % heroData.length;
        heroImage.style.opacity = 0;
        heroOverlay.style.opacity = 0;

        setTimeout(() => {
            heroImage.src = heroData[currentIndex].img;
            movieTitle.textContent = heroData[currentIndex].title;
            imdbRating.textContent = "IMDb: " + heroData[currentIndex].imdb;
            heroImage.style.opacity = 1;
            heroOverlay.style.opacity = 1;
        }, 1000);
    }, 2000);
});
