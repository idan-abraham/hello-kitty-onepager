document.addEventListener('DOMContentLoaded', () => {
    const cat = document.querySelector('#cat-in-a-box .cat');
    const catInABox = document.getElementById('cat-in-a-box');

    if (cat && catInABox) {
        document.addEventListener('mousemove', (e) => {
            const rect = catInABox.getBoundingClientRect();
            const catRect = cat.getBoundingClientRect();

            // Center of the cat
            const catX = catRect.left + catRect.width / 2;
            const catY = catRect.top + catRect.height / 2;

            const mouseX = e.clientX;
            const mouseY = e.clientY;

            const angle = Math.atan2(mouseY - catY, mouseX - catX);
            const degrees = angle * (180 / Math.PI);

            const distance = Math.sqrt(Math.pow(mouseX - catX, 2) + Math.pow(mouseY - catY, 2));

            // How far the cat can move from the center of the box
            const maxTranslate = 20;
            
            // Clamp the distance to maxTranslate
            const translate = Math.min(distance / 10, maxTranslate);

            const translateX = translate * Math.cos(angle);
            const translateY = translate * Math.sin(angle);

            cat.style.transform = `translate(${translateX}px, ${translateY}px) rotate(${degrees + 90}deg)`;
        });
    }
});
