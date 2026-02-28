document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Control de Audio (UX: Opt-in obligatorio)
    // ==========================================
    const audioBtn = document.getElementById('audio-toggle');
    const bgMusic = document.getElementById('bg-music');
    let isPlaying = false;

    // Volumen inicial bajo por cortesía UX
    bgMusic.volume = 0.3; 

    audioBtn.addEventListener('click', () => {
        if (!isPlaying) {
            bgMusic.play().catch(error => {
                console.log('Error reproduciendo audio:', error);
            });
            audioBtn.style.backgroundColor = "var(--dbz-orange)";
        } else {
            bgMusic.pause();
            audioBtn.style.backgroundColor = "rgba(255, 255, 255, 0.8)";
        }
        isPlaying = !isPlaying;
    });

    // ==========================================
    // 2. Countdown de Batalla
    // ==========================================
    const countdownElement = document.getElementById('countdown');
    // FECHA DEL CUMPLEAÑOS (Cambiar aquí)
    const eventDate = new Date('October 15, 2024 16:00:00').getTime();

    const updateCountdown = setInterval(() => {
        const now = new Date().getTime();
        const distance = eventDate - now;

        if (distance < 0) {
            clearInterval(updateCountdown);
            countdownElement.innerHTML = "<div class='event-started'>¡LA BATALLA HA COMENZADO!</div>";
            return;
        }

        // Cálculos
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Inyección HTML
        countdownElement.innerHTML = `
            <div class="time-block"><span class="number">${days}</span><span class="label">Días</span></div>
            <div class="time-block"><span class="number">${hours}</span><span class="label">Horas</span></div>
            <div class="time-block"><span class="number">${minutes}</span><span class="label">Min</span></div>
            <div class="time-block"><span class="number">${seconds}</span><span class="label">Seg</span></div>
        `;
    }, 1000);

});