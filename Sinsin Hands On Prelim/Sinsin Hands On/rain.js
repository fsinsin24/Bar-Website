function createRain() {
    const rainContainer = document.querySelector('.rain-container');
    for (let i = 0; i < 150; i++) {
        const drop = document.createElement('div');
        drop.classList.add('raindrop');
        drop.style.left = Math.random() * 100 + 'vw';
        drop.style.top = Math.random() * -100 + 'vh';
        drop.style.animationDuration = Math.random() * 2 + 1 + 's';
        drop.style.animationDelay = Math.random() * 2 + 's';
        rainContainer.appendChild(drop);
    }
}

window.addEventListener('load', createRain);

window.addEventListener("load", (event) => {
    new cursoreffects.bubbleCursor();
  });