/* Application State & Data */
const state = {
    isYesClicked: false,
    noButtonRunCount: 0
};

/*
 * Chart Initialization
 */
document.addEventListener('DOMContentLoaded', () => {
    initHappinessChart();
    initBrainSpaceChart();
    initProposalInteractions();
    initSeeEvidenceButton();
});

function initSeeEvidenceButton() {
    const btn = document.getElementById('btn-see-evidence');
    if (btn) {
        btn.addEventListener('click', () => {
            document.getElementById('data-section').scrollIntoView({ behavior: 'smooth' });
        });
    }
}

function initHappinessChart() {
    const ctx = document.getElementById('happinessChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Before You', 'First Met', 'First Date', 'Now', 'Future'],
            datasets: [{
                label: 'Happiness Level (ความสุข)',
                data: [20, 50, 80, 95, 100],
                borderColor: '#ec4899', // Pink 500
                backgroundColor: 'rgba(236, 72, 153, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#fff',
                pointBorderColor: '#ec4899',
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: (context) => `Happiness: ${context.raw}%`
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: { display: false }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });
}

function initBrainSpaceChart() {
    const ctx = document.getElementById('brainSpaceChart').getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['You (เรื่องเธอ)', 'Food (ของกิน)', 'Sleep (เรื่องนอน)', 'Work (งาน)'],
            datasets: [{
                data: [85, 10, 3, 2],
                backgroundColor: [
                    '#ec4899', // Pink 500 (You)
                    '#fbbf24', // Amber 400 (Food)
                    '#60a5fa', // Blue 400 (Sleep)
                    '#94a3b8'  // Slate 400 (Work)
                ],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { padding: 20, usePointStyle: true }
                }
            },
            layout: {
                padding: 10
            }
        }
    });
}

/*
 * Proposal Interaction Logic
 */
function initProposalInteractions() {
    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');
    const successMsg = document.getElementById('success-msg');

    // YES Button Interaction
    btnYes.addEventListener('click', () => {
        if(state.isYesClicked) return;
        state.isYesClicked = true;

        // Visual updates
        btnNo.style.display = 'none';
        btnYes.innerHTML = "I Knew It! (รู้แล้วว่าต้องตกลง) 😘";
        btnYes.classList.remove('hover:scale-110');
        btnYes.classList.add('animate-bounce');
        successMsg.classList.remove('hidden');

        // Trigger Confetti
        startConfetti();

        // Scroll to message slightly
        setTimeout(() => {
            successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
    });

    // NO Button Interaction (Desktop Hover)
    btnNo.addEventListener('mouseover', (e) => {
        if (window.matchMedia("(min-width: 768px)").matches) {
            moveButton(btnNo);
        }
    });

    // NO Button Interaction (Mobile Touch - prevents clicking)
    btnNo.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Stop click
        moveButton(btnNo);
    }, { passive: false });

    // NO Button Click fallback (if they somehow click it)
    btnNo.addEventListener('click', (e) => {
        e.preventDefault();
        moveButton(btnNo);
        alert("Button malfunction! Try the pink one. \n(ปุ่มเสียครับ ลองกดสีชมพูดูนะ)");
    });
}

function moveButton(btn) {
    state.noButtonRunCount++;

    // If they chase it too much, just hide it
    if (state.noButtonRunCount > 5) {
        btn.style.opacity = '0';
        setTimeout(() => { btn.style.display = 'none'; }, 300);
        return;
    }

    // Calculate random position within container bounds, roughly
    // Simple localized random jump
    const xOffset = (Math.random() * 200 - 100);
    const yOffset = (Math.random() * 200 - 100);

    btn.style.transform = `translate(${xOffset}px, ${yOffset}px)`;

    // Change text sometimes
    const texts = ["Are you sure? (แน่ใจ?)", "Think again (คิดใหม่)", "Missed me (กดไม่โดน)", "No way (ไม่ได้หรอก)"];
    btn.innerText = texts[Math.floor(Math.random() * texts.length)];
}

/*
 * Confetti Logic (Canvas)
 */
function startConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 150;

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            speed: Math.random() * 3 + 2,
            color: `hsl(${Math.random() * 360}, 100%, 70%)`,
            size: Math.random() * 5 + 2,
            oscillation: Math.random() * 2,
            angle: Math.random() * Math.PI * 2
        });
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p, index) => {
            p.y += p.speed;
            p.x += Math.sin(p.angle) * p.oscillation;
            p.angle += 0.1;

            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();

            // Reset if off screen
            if (p.y > canvas.height) {
                p.y = -10;
                p.x = Math.random() * canvas.width;
            }
        });

        if(state.isYesClicked) requestAnimationFrame(draw);
    }

    draw();

    // Resize handler
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}
