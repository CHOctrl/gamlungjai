document.addEventListener('DOMContentLoaded', () => {
    const cheerBtn = document.getElementById('cheer-btn');
    const messageDisplay = document.getElementById('message-display');
    const mascot = document.querySelector('.mascot');

    const messages = [
        "You are doing better than you think! 🌸",
        "It's okay to take a break. 🍵",
        "Small progress is still progress. 🐢",
        "Your effort matters, even when no one sees it. ✨",
        "Breathe in... Breathe out... You've got this. 🍃",
        "Don't forget to be kind to yourself. 💖",
        "You are capable of amazing things! 🚀",
        "One step at a time. 🐾",
        "Sending you a virtual hug! 🫂",
        "The world is better with you in it. 🌍",
        "Mistakes are proof that you are trying. 🎨",
        "Today is a fresh start. ☀️",
        "Trust the process. 🌱",
        "You are strong enough to handle this. 💪",
        "Focus on the good. 🌈"
    ];

    const mascots = [
        "ʕ•ᴥ•ʔ",
        "(◕‿◕✿)",
        "uwu",
        "nya~",
        "(｡♥‿♥｡)",
        "ʕ·͡ᴥ·ʔ",
        "ᶘ ᵒᴥᵒᶅ",
        "(ᵔᴥᵔ)",
        "ฅ^•ﻌ•^ฅ",
        "◕3◕"
    ];

    function getRandomItem(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    function triggerConfetti() {
        if (typeof confetti === 'function') {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#ffb7b2', '#ffdac1', '#e2f0cb', '#b5ead7', '#c7ceea'] // Pastel colors
            });
        }
    }

    function updateContent() {
        // Fade out
        messageDisplay.style.opacity = '0';
        mascot.style.transform = 'scale(0.8) rotate(-10deg)';
        
        setTimeout(() => {
            // Update text and mascot
            messageDisplay.textContent = getRandomItem(messages);
            mascot.textContent = getRandomItem(mascots);
            
            // Fade in
            messageDisplay.style.opacity = '1';
            mascot.style.transform = 'scale(1) rotate(0deg)';
            
            // Trigger confetti
            triggerConfetti();
        }, 300);
    }

    cheerBtn.addEventListener('click', updateContent);

    // Initial random mascot on load (keep default message or random?)
    // Let's randomize mascot on load too for variety
    mascot.textContent = getRandomItem(mascots);
    
    // Add a little interaction to the mascot itself
    mascot.addEventListener('click', () => {
        mascot.animate([
            { transform: 'scale(1)' },
            { transform: 'scale(1.2)' },
            { transform: 'scale(1)' }
        ], {
            duration: 300,
            easing: 'ease-out'
        });
        confetti({
            particleCount: 15,
            spread: 30,
            origin: { y: 0.5 },
            colors: ['#FFD1DC', '#E0F7FA'],
            scalar: 0.8
        });
    });

    // Add CSS transition for opacity to message display via JS or just rely on CSS class if I added it?
    // Let's add the transition property directly here to be sure, or better, in CSS. 
    // I'll add it here to ensure it works without editing CSS file again.
    messageDisplay.style.transition = 'opacity 0.3s ease-in-out';
    mascot.style.transition = 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';

});
