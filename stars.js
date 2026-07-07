const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let w;
let h;
let stars = [];

function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;

    stars = [];

    const amount = Math.floor((w * h) / 9000);

    for (let i = 0; i < amount; i++) {
        stars.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: Math.random() * 1.8 + 0.2,
            a: Math.random(),
            s: Math.random() * 0.02 + 0.004
        });
    }
}

window.addEventListener("resize", resize);

resize();

function draw() {

    ctx.clearRect(0, 0, w, h);

    for (const star of stars) {

        star.a += star.s;

        if (star.a > 1 || star.a < 0.15) {
            star.s *= -1;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${star.a})`;
        ctx.fill();
    }

    requestAnimationFrame(draw);
}

draw();

let shooting = [];

setInterval(() => {

    shooting.push({
        x: Math.random() * w,
        y: Math.random() * h * 0.5,
        vx: 9,
        vy: 5,
        life: 0
    });

}, 7000);

function shootingLoop() {

    for (let i = shooting.length - 1; i >= 0; i--) {

        const s = shooting[i];

        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - 80, s.y - 45);

        ctx.strokeStyle = "rgba(255,255,255,.6)";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        s.x += s.vx;
        s.y += s.vy;
        s.life++;

        if (s.life > 35) {
            shooting.splice(i, 1);
        }
    }

    requestAnimationFrame(shootingLoop);
}

shootingLoop();