const startBtn = document.getElementById('startBtn');
const welcomeScreen = document.getElementById('welcomeScreen');
const mainContent = document.getElementById('mainContent');
const bgMusic = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
const typing = document.getElementById('typing');

// เปิดเว็บ
startBtn.addEventListener('click', () => {

    welcomeScreen.style.display = 'none';
    mainContent.style.display = 'block';

    bgMusic.play();

    startTyping();
});

// เปิดปิดเพลง
musicBtn.addEventListener('click', () => {

    if(bgMusic.paused) {
        bgMusic.play();
    } else {
        bgMusic.pause();
    }
});

// Typing Effect
const text = 'ขอบคุณที่อยู่ด้วยกันมาตลอดนะงับบบบ ❤️ \nขอให้ปีนี้เป็นปีที่ดีที่สุดของที่รักกกก';

let index = 0;

function startTyping() {

    const interval = setInterval(() => {

        typing.innerHTML += text[index];
        index++;

        if(index >= text.length) {
            clearInterval(interval);
        }

    }, 80);
}

// Countdown
const startDate = new Date('2025-04-23');

function updateCountdown() {

    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    document.getElementById('countdown').innerHTML = `
        เราอยู่ด้วยกันมาแล้ว <br>
        ${days} วัน ${hours} ชั่วโมง ${minutes} นาที
    `;
}

setInterval(updateCountdown,1000);
updateCountdown();

// Heart Effect
function createHeart() {

    const heart = document.createElement('div');

    heart.classList.add('heart');

    heart.innerHTML = '❤️';

    heart.style.left = Math.random() * 100 + 'vw';

    heart.style.fontSize = Math.random() * 20 + 15 + 'px';

    heart.style.animationDuration = Math.random() * 3 + 3 + 's';

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 300);