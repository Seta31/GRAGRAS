// script.js
document.addEventListener('DOMContentLoaded', () => {
    // Enhanced hover effect for abilities
    const abilities = document.querySelectorAll('.ability');
    abilities.forEach(ability => {
        ability.addEventListener('mouseover', () => {
            ability.style.background = 'linear-gradient(to right, rgba(0, 255, 204, 0.3), rgba(255, 215, 0, 0.3))';
            ability.style.transition = 'all 0.3s ease';
        });
        ability.addEventListener('mouseout', () => {
            ability.style.background = 'rgba(0, 0, 0, 0.3)';
        });
    });

    // Enhanced quote animation with sound effect simulation
    const quotes = document.querySelectorAll('#quotes li');
    quotes.forEach(quote => {
        quote.addEventListener('click', () => {
            quote.style.animation = 'bounce 0.8s ease';
            // Simulate sound effect (no actual audio due to browser limitations)
            const soundEffect = document.createElement('div');
            soundEffect.textContent = 'Pop!';
            soundEffect.style.position = 'absolute';
            soundEffect.style.color = '#ffd700';
            soundEffect.style.fontWeight = 'bold';
            soundEffect.style.opacity = '0';
            soundEffect.style.transition = 'opacity 0.5s, transform 0.5s';
            soundEffect.style.transform = 'translateY(0)';
            quote.appendChild(soundEffect);
            setTimeout(() => {
                soundEffect.style.opacity = '1';
                soundEffect.style.transform = 'translateY(-20px)';
            }, 10);
            setTimeout(() => {
                soundEffect.remove();
                quote.style.animation = '';
            }, 800);
        });
    });

    // Parallax effect for header background
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        const scrollPosition = window.scrollY;
        header.style.backgroundPositionY = `${scrollPosition * 0.5}px`;
    });

    // Scroll-triggered animations for sections
    const sections = document.querySelectorAll('section');
    const options = {
        threshold: 0.2
    };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideIn 1.2s ease-out forwards';
                entry.target.style.opacity = '1';
            }
        });
    }, options);
    sections.forEach(section => {
        section.style.opacity = '0';
        observer.observe(section);
    });

    // Skin gallery hover animation
    const skins = document.querySelectorAll('.skin');
    skins.forEach(skin => {
        skin.addEventListener('mouseover', () => {
            const img = skin.querySelector('img');
            img.style.transform = 'scale(1.15) rotate(3deg)';
            img.style.borderColor = '#ffd700';
        });
        skin.addEventListener('mouseout', () => {
            const img = skin.querySelector('img');
            img.style.transform = 'scale(1) rotate(0deg)';
            img.style.borderColor = '#00ffcc';
        });
    });
});