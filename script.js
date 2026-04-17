document.addEventListener('DOMContentLoaded', () => {
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        const img = card.querySelector('.project-media');
        if (!img) return;

        const staticSrc = img.src;
        const gifSrc = img.getAttribute('data-gif');

        if (gifSrc) {
            card.addEventListener('mouseenter', () => {
                img.src = gifSrc;
            });

            card.addEventListener('mouseleave', () => {
                img.src = staticSrc;
            });
        }
    });

    // Page fade-in
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.6s ease';
    requestAnimationFrame(() => {
        document.body.style.opacity = '1';
    });
});

function openPDF() {
    window.open('Media/qea3_final_dft-3.pdf', 'PDFWindow', 'width=800,height=1000');
}