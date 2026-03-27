const confettiContainer = document.getElementById('confetti-container');
const balloonsContainer = document.getElementById('balloons-container');
const musicToggle = document.getElementById('music-toggle');
const birthdayMusic = document.getElementById('birthday-music');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-nav.prev');
const lightboxNext = document.querySelector('.lightbox-nav.next');
const galleryItems = document.querySelectorAll('.gallery-item');

const envelope = document.getElementById('envelope');
const envelopePage = document.getElementById('envelope-page');
const birthdayPage = document.getElementById('birthday-page');

const confettiColors = ['#FF1493', '#FF69B4', '#FFC0CB', '#F4C2C2', '#FF66CC', '#DE5D83', '#FFB6C1', '#FF1493'];
const balloonEmojis = ['🎈', '🎈', '🎈', '🎈', '🎈'];
const clickParticles = ['✨', '💖', '💕', '🎉', '💗', '🌸'];

let isPlaying = false;
let currentIndex = 0;

function createTransitionParticles() {
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'click-particle';
            particle.textContent = clickParticles[Math.floor(Math.random() * clickParticles.length)];
            particle.style.left = Math.random() * 100 + 'vw';
            particle.style.top = Math.random() * 100 + 'vh';
            particle.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
            particle.style.animation = 'particleBurst 1.5s ease forwards';
            document.body.appendChild(particle);
            setTimeout(() => particle.remove(), 1500);
        }, i * 30);
    }
}

envelope.addEventListener('click', () => {
    envelope.classList.add('open');
    createTransitionParticles();
    
    setTimeout(() => {
        envelopePage.classList.add('hidden');
        birthdayPage.classList.add('show');
        startAnimations();
    }, 600);
});

function createConfetti() {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.backgroundColor = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    confetti.style.width = Math.random() * 12 + 6 + 'px';
    confetti.style.height = Math.random() * 12 + 6 + 'px';
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    confetti.style.animationDuration = Math.random() * 3 + 4 + 's';
    confetti.style.opacity = Math.random() * 0.8 + 0.2;
    
    confettiContainer.appendChild(confetti);
    
    setTimeout(() => {
        confetti.style.opacity = '0';
        setTimeout(() => confetti.remove(), 300);
    }, 6000);
}

function createBalloon() {
    const balloon = document.createElement('div');
    balloon.className = 'balloon';
    balloon.textContent = balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)];
    balloon.style.left = Math.random() * 100 + 'vw';
    balloon.style.fontSize = Math.random() * 20 + 25 + 'px';
    balloon.style.animationDuration = Math.random() * 5 + 8 + 's';
    balloon.style.opacity = Math.random() * 0.6 + 0.4;
    
    balloonsContainer.appendChild(balloon);
    
    setTimeout(() => {
        balloon.style.opacity = '0';
        setTimeout(() => balloon.remove(), 300);
    }, 11000);
}

let animationInterval;
function startAnimations() {
    animationInterval = setInterval(() => {
        createConfetti();
        createBalloon();
    }, 400);
    
    for (let i = 0; i < 5; i++) {
        setTimeout(createBalloon, i * 300);
    }
}

function createClickParticle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'click-particle';
    particle.textContent = clickParticles[Math.floor(Math.random() * clickParticles.length)];
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    document.body.appendChild(particle);
    
    setTimeout(() => particle.remove(), 1000);
}

document.addEventListener('click', (e) => {
    if (birthdayPage.classList.contains('show')) {
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                createClickParticle(
                    e.clientX + (Math.random() - 0.5) * 40,
                    e.clientY + (Math.random() - 0.5) * 40
                );
            }, i * 100);
        }
    }
});

function toggleMusic() {
    if (isPlaying) {
        birthdayMusic.pause();
        musicToggle.classList.remove('playing');
        musicToggle.querySelector('.music-text').textContent = 'Play Music';
    } else {
        birthdayMusic.play();
        musicToggle.classList.add('playing');
        musicToggle.querySelector('.music-text').textContent = 'Pause Music';
    }
    isPlaying = !isPlaying;
}

musicToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMusic();
});

function showImage(index) {
    currentIndex = index;
    if (currentIndex < 0) currentIndex = galleryItems.length - 1;
    if (currentIndex >= galleryItems.length) currentIndex = 0;
    
    const img = galleryItems[currentIndex].querySelector('img');
    lightboxImg.src = img.src;
}

galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        showImage(index);
        lightbox.classList.add('show');
        document.body.style.overflow = 'hidden';
    });
});

lightboxClose.addEventListener('click', () => {
    lightbox.classList.remove('show');
    document.body.style.overflow = '';
});

lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    showImage(currentIndex - 1);
});

lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    showImage(currentIndex + 1);
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('show');
        document.body.style.overflow = '';
    }
});

function closeLightbox() {
    lightbox.classList.remove('show');
    document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('show')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
        if (e.key === 'ArrowRight') showImage(currentIndex + 1);
    }
});

const editableWishes = document.querySelector('.editable-wishes');
if (editableWishes) {
    editableWishes.setAttribute('data-placeholder', editableWishes.textContent);
}
