// App initialization
document.addEventListener('DOMContentLoaded', () => {
    initializeGreeting();
    initializeGallery();
    initializeCards();
    initializeConfettiOnLoad();
    initializeWishButton();
    initializeGame();
    initializeMusicPlayer();
    enableKeyboardShortcuts();
    createFloatingHearts();
});

// YouTube player state
let ytPlayer = null;
let ytReady = false;
function createYouTubePlayer() {
    const iframe = document.getElementById('yt-player');
    if (!iframe || !window.YT || !window.YT.Player) return;
    ytPlayer = new YT.Player('yt-player', {
        events: {
            onReady: () => { ytReady = true; },
        }
    });
}
// IFrame API callback
window.onYouTubeIframeAPIReady = function() {
    createYouTubePlayer();
};

// Typed greeting
function initializeGreeting() {
    if (window.Typed) {
        const typed = new Typed('#typed-greeting', {
            strings: [
                'Wishing you a day filled with love and smiles ✨',
                'Here’s to another year of amazing memories 🎂',
                'You are cherished today and always 💖'
            ],
            typeSpeed: 35,
            backSpeed: 18,
            backDelay: 1600,
            smartBackspace: true,
            loop: true
        });
    } else {
        const el = document.getElementById('typed-greeting');
        if (el) el.textContent = 'Wishing you a day filled with love and smiles ✨';
    }
}

// Glide gallery with error handling
function initializeGallery() {
    if (window.Glide) {
        const glide = new Glide('#gallery', {
            type: 'carousel',
            autoplay: 3000,
            hoverpause: true,
            perView: 1,
            animationDuration: 600
        });
        glide.mount();
    }
    
    // Add error handling for images
    const images = document.querySelectorAll('#gallery img');
    images.forEach((img, index) => {
        img.addEventListener('error', () => {
            console.error(`Failed to load image ${index + 1}:`, img.src);
            img.style.display = 'none';
            // Show placeholder text
            const slide = img.closest('.glide__slide');
            if (slide && !slide.querySelector('.placeholder')) {
                const placeholder = document.createElement('div');
                placeholder.className = 'placeholder flex items-center justify-center h-full bg-gray-200 rounded-xl';
                placeholder.innerHTML = `<div class="text-gray-500 text-center"><i class="fas fa-image text-4xl mb-2"></i><p>Image ${index + 1}</p><p class="text-sm">Loading...</p></div>`;
                slide.appendChild(placeholder);
            }
        });
        
        img.addEventListener('load', () => {
            console.log(`Successfully loaded image ${index + 1}:`, img.src);
        });
    });
}

// Card flipping + sparkle + confetti
function initializeCards() {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        const toggle = () => {
            card.classList.toggle('flipped');
            createSparkleEffect(card);
            if (card.dataset.card === '1' && card.classList.contains('flipped')) {
                createConfettiBurst();
            }
        };
        card.addEventListener('click', toggle);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggle();
            }
        });
    });
}

// Confetti helpers
function initializeConfettiOnLoad() {
    setTimeout(createConfettiBurst, 800);
}
function createConfettiBurst() {
    if (window.confetti) {
        const count = 200;
        const defaults = { origin: { y: 0.6 } };
        function fire(particleRatio, opts) {
            confetti(Object.assign({}, defaults, opts, {
                particleCount: Math.floor(count * particleRatio)
            }));
        }
        fire(0.25, { spread: 26, startVelocity: 55 });
        fire(0.2, { spread: 60 });
        fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
        fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
        fire(0.1, { spread: 120, startVelocity: 45 });
    }
}

// Wish button
function initializeWishButton() {
    const btn = document.getElementById('wish-btn');
    if (!btn) return;
    btn.addEventListener('click', makeWish);
}

function makeWish() {
    createWishEffect();
    showWishMessage();
    createConfettiBurst();
    animateCake();
}

// Sparkle effect
function createSparkleEffect(element) {
    const rect = element.getBoundingClientRect();
    const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#1dd1a1'];
    for (let i = 0; i < 10; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            width: 5px; height: 5px; border-radius: 50%;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            pointer-events: none; z-index: 1000; animation: sparkle-out 900ms ease-out forwards;`;
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 1000);
    }
}

// Floating balloons emoji fill
function createFloatingHearts() {
    const hearts = document.querySelectorAll('.floating-hearts');
    const balloonEmojis = ['🎈', '🎈', '🎈', '🎈', '🎈', '🎈', '🎈', '🎈', '🎈', '🎈'];
    hearts.forEach((heart, index) => {
        heart.textContent = balloonEmojis[index] || '🎈';
        heart.style.fontSize = '24px';
        heart.style.animationDelay = `${index * 0.6}s`;
    });
}

// Wish overlay
function createWishEffect() {
    const button = document.getElementById('wish-btn');
    if (!button) return;
    const rect = button.getBoundingClientRect();
    for (let i = 0; i < 14; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `position: fixed; left: ${rect.left + rect.width/2}px; top: ${rect.top + rect.height/2}px; width: 6px; height: 6px; border-radius: 50%; background: linear-gradient(45deg,#ff6b6b,#feca57); pointer-events:none; z-index:1000; animation: wish-particle 1.6s ease-out forwards;`;
        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 1700);
    }
}

function showWishMessage() {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
        <div role="dialog" aria-modal="true" aria-label="Wish made" style="position: fixed; inset: 0; display: grid; place-items: center; z-index: 2000;">
            <div style="background: rgba(255,255,255,0.95); color:#333; padding: 28px; border-radius: 18px; text-align:center; box-shadow: 0 20px 40px rgba(0,0,0,0.35); animation: message-pop .4s ease-out; max-width: 90vw;">
                <h3 style="margin-bottom: 10px; font-weight:700;">✨ Your Wish Has Been Made! ✨</h3>
                <p style="margin-bottom: 18px;">May all your dreams come true this year!</p>
                <button aria-label="Close" style="background: linear-gradient(45deg,#ff6b6b,#feca57); border:none; padding:10px 20px; border-radius: 25px; color:white; font-weight:600; cursor:pointer;">Close</button>
        </div>
        </div>`;
    const dialog = wrapper.firstElementChild;
    dialog.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON' || e.target === dialog) wrapper.remove();
    });
    document.body.appendChild(wrapper);
    setTimeout(() => wrapper.remove(), 5000);
}

function animateCake() {
    const cake = document.querySelector('.cake');
    const flame = document.querySelector('.flame');
    if (cake) cake.style.animation = 'cake-bounce 0.6s ease-out';
    if (flame) flame.style.animation = 'flicker 0.2s ease-in-out infinite alternate';
    setTimeout(() => {
        if (cake) cake.style.animation = '';
        if (flame) flame.style.animation = 'flicker 0.5s ease-in-out infinite alternate';
    }, 650);
}

// Game: Balloon Pop
function initializeGame() {
    const area = document.getElementById('game-area');
    const startBtn = document.getElementById('start-game');
    const scoreEl = document.getElementById('score');
    const goalEl = document.getElementById('goal-count');
    if (!area || !startBtn || !scoreEl || !goalEl) return;

    const goal = 10;
    goalEl.textContent = String(goal);
    let score = 0;
    let running = false;
    let spawner;

    function spawnBalloon() {
        if (!running) return;
        const balloon = document.createElement('button');
        balloon.setAttribute('aria-label', 'Balloon');
        balloon.className = 'absolute rounded-full focus:outline-none';
        const size = 40 + Math.random() * 40;
        const left = Math.random() * (area.clientWidth - size);
        balloon.style.width = `${size}px`;
        balloon.style.height = `${size * 1.2}px`;
        balloon.style.left = `${left}px`;
        balloon.style.bottom = `-60px`;
        balloon.style.background = `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.85), rgba(255,0,128,0.8))`;
        balloon.style.boxShadow = '0 10px 20px rgba(0,0,0,0.25)';
        balloon.style.border = '2px solid rgba(255,255,255,0.6)';
        balloon.style.transition = 'transform .1s ease';

        const duration = 4000 + Math.random() * 2500;
        const start = performance.now();
        function animate(now) {
            const t = (now - start) / duration;
            if (!running || t >= 1) { balloon.remove(); return; }
            const y = t * (area.clientHeight + 120);
            balloon.style.transform = `translateY(${-y}px)`;
            requestAnimationFrame(animate);
        }
        requestAnimationFrame(animate);

        const pop = () => {
            score += 1;
            scoreEl.textContent = String(score);
            createConfettiBurst();
            balloon.remove();
            if (score >= goal) {
                win();
            }
        };
        balloon.addEventListener('click', pop);
        balloon.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pop(); }
        });
        area.appendChild(balloon);
    }

    function win() {
        running = false;
        clearInterval(spawner);
        showWinToast();
        createConfettiBurst();
    }

    function showWinToast() {
        const toast = document.createElement('div');
        toast.style.cssText = 'position:fixed; bottom:24px; left:50%; transform:translateX(-50%); background:rgba(17,24,39,0.95); color:white; padding:12px 18px; border-radius:9999px; box-shadow:0 10px 30px rgba(0,0,0,.35); z-index:3000;';
        toast.textContent = 'You win! Happy Birthday! 🎉';
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }

    startBtn.addEventListener('click', () => {
        score = 0; scoreEl.textContent = '0';
        area.innerHTML = '';
        running = true;
        clearInterval(spawner);
        spawner = setInterval(spawnBalloon, 550);
    });
}

// Music Player
function initializeMusicPlayer() {
    const audio = document.getElementById('birthday-song');
    const playToggle = document.getElementById('play-toggle');
    const volume = document.getElementById('volume');
    const seek = document.getElementById('seek');
    if (!playToggle || !volume || !seek) return;

    let seeking = false;
    if (audio) audio.volume = parseFloat(volume.value);

    function updateToggleIcon(isPlaying) {
        const icon = playToggle.querySelector('i');
        if (!icon) return;
        icon.className = isPlaying ? 'fas fa-pause' : 'fas fa-play';
    }

    function tryAutoplay() {
        if (ytReady && ytPlayer) {
            ytPlayer.playVideo();
            updateToggleIcon(true);
        } else if (audio) {
            audio.play().then(() => updateToggleIcon(true)).catch(() => updateToggleIcon(false));
        }
    }

    // Autoplay after user gesture
    window.addEventListener('click', tryAutoplay, { once: true });
    window.addEventListener('touchstart', tryAutoplay, { once: true });

    playToggle.addEventListener('click', () => {
        if (ytReady && ytPlayer) {
            const state = ytPlayer.getPlayerState();
            if (state !== 1) { ytPlayer.playVideo(); updateToggleIcon(true); }
            else { ytPlayer.pauseVideo(); updateToggleIcon(false); }
        } else if (audio) {
            if (audio.paused) { audio.play(); updateToggleIcon(true); }
            else { audio.pause(); updateToggleIcon(false); }
        }
    });

    volume.addEventListener('input', () => {
        const v = parseFloat(volume.value);
        if (ytReady && ytPlayer && ytPlayer.setVolume) ytPlayer.setVolume(Math.round(v * 100));
        if (audio) audio.volume = v;
    });

    // Track time updates
    function onTick() {
        if (seeking) return;
        let pct = 0;
        if (ytReady && ytPlayer && ytPlayer.getDuration) {
            const d = ytPlayer.getDuration() || 0;
            const t = ytPlayer.getCurrentTime ? ytPlayer.getCurrentTime() : 0;
            pct = d ? (t / d) * 100 : 0;
        } else if (audio) {
            pct = (audio.currentTime / (audio.duration || 1)) * 100;
        }
        seek.value = String(pct);
        requestAnimationFrame(onTick);
    }
    requestAnimationFrame(onTick);

    seek.addEventListener('input', () => {
        seeking = true;
        const pct = parseFloat(seek.value) / 100;
        if (ytReady && ytPlayer && ytPlayer.seekTo) {
            const d = ytPlayer.getDuration() || 0;
            ytPlayer.seekTo(d * pct, true);
        } else if (audio) {
            audio.currentTime = (audio.duration || 0) * pct;
        }
    });
    seek.addEventListener('change', () => { seeking = false; });

    // If API already loaded before DOMContentLoaded
    if (window.YT && window.YT.Player && !ytPlayer) createYouTubePlayer();
}

// Keyboard shortcuts
function enableKeyboardShortcuts() {
document.addEventListener('keydown', function(e) {
        if (e.target instanceof HTMLInputElement) return;
    switch(e.key) {
        case ' ':
            e.preventDefault();
            makeWish();
            break;
        case '1':
        case '2':
        case '3':
            case '4': {
                const idx = parseInt(e.key) - 1;
            const cards = document.querySelectorAll('.card');
                if (cards[idx]) cards[idx].dispatchEvent(new Event('click'));
                break;
            }
            default:
            break;
    }
});
}

// Extra CSS animations
const style = document.createElement('style');
style.textContent = `
@keyframes sparkle-out { 0% { transform: translate(0,0) scale(1); opacity: 1;} 100% { transform: translate(${Math.random()*200-100}px, ${Math.random()*200-100}px) scale(0); opacity:0;} }
@keyframes wish-particle { 0% { transform: translate(0,0) scale(1); opacity: 1;} 100% { transform: translate(${Math.random()*300-150}px, ${Math.random()*300-150}px) scale(0); opacity:0;} }
@keyframes message-pop { 0% { transform: translate(-50%, -50%) scale(.6); opacity: 0;} 100% { transform: translate(-50%, -50%) scale(1); opacity: 1;} }
@keyframes cake-bounce { 0%,100%{ transform: scale(1);} 50%{ transform: scale(1.1);} }
.sparkle { position: fixed; pointer-events: none; z-index: 1000; }
`;
document.head.appendChild(style); 