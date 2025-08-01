// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the page
    initializePage();
    
    // Add card click listeners
    addCardListeners();
    
    // Add floating hearts animation
    createFloatingHearts();
});

// Initialize page animations
function initializePage() {
    // Play birthday song on page load
    setTimeout(() => {
        const audio = document.getElementById('birthday-song');
        if (audio) {
            audio.volume = 0.3;
            audio.play().catch(e => console.log('Audio autoplay blocked'));
        }
    }, 1000);
    
    // Add entrance animations
    animateElements();
}

// Add card flip functionality
function addCardListeners() {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        card.addEventListener('click', function() {
            // Flip the card
            this.classList.toggle('flipped');
            
            // Add sparkle effect
            createSparkleEffect(this);
            
            // Play flip sound
            playFlipSound();
            
            // Show confetti if it's the first card
            if (this.dataset.card === '1' && !this.classList.contains('flipped')) {
                createConfetti();
            }
        });
    });
}

// Create sparkle effect around clicked element
function createSparkleEffect(element) {
    const rect = element.getBoundingClientRect();
    const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#1dd1a1'];
    
    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            width: 4px;
            height: 4px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            animation: sparkle-out 1s ease-out forwards;
        `;
        
        document.body.appendChild(sparkle);
        
        // Remove sparkle after animation
        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }
}

// Create confetti effect
function createConfetti() {
    const container = document.getElementById('confetti-container');
    const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#1dd1a1', '#ff9ff3'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.cssText = `
                left: ${Math.random() * 100}%;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                animation-delay: ${Math.random() * 0.5}s;
                animation-duration: ${3 + Math.random() * 2}s;
            `;
            
            container.appendChild(confetti);
            
            // Remove confetti after animation
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }, i * 50);
    }
}

// Create floating hearts animation
function createFloatingHearts() {
    const hearts = document.querySelectorAll('.floating-hearts');
    
    hearts.forEach((heart, index) => {
        // Add heart emoji
        heart.innerHTML = '❤️';
        heart.style.fontSize = '20px';
        heart.style.animationDelay = `${index * 0.6}s`;
    });
}

// Animate elements on page load
function animateElements() {
    const elements = document.querySelectorAll('.card, .birthday-cake, .make-wish-btn');
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.6s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 1000 + index * 200);
    });
}

// Make wish function
function makeWish() {
    // Create special wish effect
    createWishEffect();
    
    // Show special message
    showWishMessage();
    
    // Create extra confetti
    createConfetti();
    
    // Animate cake
    animateCake();
}

// Create wish effect
function createWishEffect() {
    const button = document.querySelector('.make-wish-btn');
    const rect = button.getBoundingClientRect();
    
    // Create wish particles
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            width: 6px;
            height: 6px;
            background: linear-gradient(45deg, #ff6b6b, #feca57);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            animation: wish-particle 2s ease-out forwards;
        `;
        
        document.body.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => {
            particle.remove();
        }, 2000);
    }
}

// Show wish message
function showWishMessage() {
    const message = document.createElement('div');
    message.innerHTML = `
        <div style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(255, 255, 255, 0.95);
            padding: 30px;
            border-radius: 20px;
            text-align: center;
            z-index: 2000;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
            animation: message-pop 0.5s ease-out;
        ">
            <h3 style="color: #333; margin-bottom: 15px;">✨ Your Wish Has Been Made! ✨</h3>
            <p style="color: #666; margin-bottom: 20px;">May all your dreams come true this year!</p>
            <button onclick="this.parentElement.parentElement.remove()" style="
                background: linear-gradient(45deg, #ff6b6b, #feca57);
                border: none;
                padding: 10px 20px;
                border-radius: 25px;
                color: white;
                cursor: pointer;
                font-weight: 600;
            ">Close</button>
        </div>
    `;
    
    document.body.appendChild(message);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (message.parentElement) {
            message.remove();
        }
    }, 5000);
}

// Animate cake
function animateCake() {
    const cake = document.querySelector('.cake');
    const flame = document.querySelector('.flame');
    
    // Make cake bounce
    cake.style.animation = 'cake-bounce 0.6s ease-out';
    
    // Make flame flicker more
    flame.style.animation = 'flicker 0.2s ease-in-out infinite alternate';
    
    // Reset animations
    setTimeout(() => {
        cake.style.animation = '';
        flame.style.animation = 'flicker 0.5s ease-in-out infinite alternate';
    }, 600);
}

// Play flip sound
function playFlipSound() {
    // Create audio context for sound effect
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkle-out {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) scale(0);
            opacity: 0;
        }
    }
    
    @keyframes wish-particle {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(${Math.random() * 300 - 150}px, ${Math.random() * 300 - 150}px) scale(0);
            opacity: 0;
        }
    }
    
    @keyframes message-pop {
        0% {
            transform: translate(-50%, -50%) scale(0.5);
            opacity: 0;
        }
        100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
    }
    
    @keyframes cake-bounce {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.1);
        }
    }
    
    .sparkle {
        position: fixed;
        pointer-events: none;
        z-index: 1000;
    }
`;

document.head.appendChild(style);

// Add hover effects for cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05) rotateY(5deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('flipped')) {
                this.style.transform = 'translateY(0) scale(1) rotateY(0deg)';
            }
        });
    });
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    switch(e.key) {
        case ' ':
            e.preventDefault();
            makeWish();
            break;
        case '1':
        case '2':
        case '3':
        case '4':
            const cardIndex = parseInt(e.key) - 1;
            const cards = document.querySelectorAll('.card');
            if (cards[cardIndex]) {
                cards[cardIndex].click();
            }
            break;
    }
});

// Add touch support for mobile
document.addEventListener('touchstart', function() {
    // Enable audio context on touch
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    audioContext.resume();
}, { once: true });

// Add scroll-triggered animations
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.background-animation');
    
    if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add window resize handler
window.addEventListener('resize', function() {
    // Recalculate card positions if needed
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.style.transform = '';
    });
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add Easter egg - click on birthday icon
document.addEventListener('DOMContentLoaded', function() {
    const birthdayIcon = document.querySelector('.birthday-icon');
    let clickCount = 0;
    
    if (birthdayIcon) {
        birthdayIcon.addEventListener('click', function() {
            clickCount++;
            
            if (clickCount >= 5) {
                // Secret animation
                this.style.animation = 'spin 1s ease-in-out';
                createConfetti();
                
                setTimeout(() => {
                    this.style.animation = 'bounce 2s infinite';
                }, 1000);
                
                clickCount = 0;
            }
        });
    }
});

// Add spin animation
const spinStyle = document.createElement('style');
spinStyle.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;
document.head.appendChild(spinStyle); 