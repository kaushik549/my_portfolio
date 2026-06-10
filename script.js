// ==========================================
// BACKGROUND FLOATING PARTICLES EFFECT
// ==========================================
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particlesArray;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.color = 'rgba(145, 94, 255, ' + (Math.random() * 0.5 + 0.2) + ')';
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particlesArray = [];
    let numberOfParticles = (canvas.width * canvas.height) / 9000; 
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
    requestAnimationFrame(animateParticles);
}
initParticles();
animateParticles();


// ==========================================
// INTERACTIVE 3D WIREFRAME GLOBE ANIMATION (CONTACT SECTION)
// ==========================================
const globeCanvas = document.getElementById('globeCanvas');
const gCtx = globeCanvas.getContext('2d');

globeCanvas.width = 400;
globeCanvas.height = 400;

const width = globeCanvas.width;
const height = globeCanvas.height;
const cx = width / 2;
const cy = height / 2;
const radius = 130; 

let nodes = [];
let angleX = 0.006; 
let angleY = 0.009;

function createGlobe() {
    nodes = [];
    let dTheta = Math.PI / 12;
    let dPhi = Math.PI / 12;
    for (let theta = 0; theta < Math.PI; theta += dTheta) {
        for (let phi = 0; phi < Math.PI * 2; phi += dPhi) {
            let x = radius * Math.sin(theta) * Math.cos(phi);
            let y = radius * Math.sin(theta) * Math.sin(phi);
            let z = radius * Math.cos(theta);
            nodes.push({ x, y, z });
        }
    }
}

function rotateX(node, angle) {
    let cos = Math.cos(angle);
    let sin = Math.sin(angle);
    let y = node.y * cos - node.z * sin;
    let z = node.z * cos + node.y * sin;
    node.y = y;
    node.z = z;
}

function rotateY(node, angle) {
    let cos = Math.cos(angle);
    let sin = Math.sin(angle);
    let x = node.x * cos - node.z * sin;
    let z = node.z * cos + node.x * sin;
    node.x = x;
    node.z = z;
}

function drawGlobe() {
    gCtx.clearRect(0, 0, width, height);
    nodes.forEach(node => {
        rotateX(node, angleX);
        rotateY(node, angleY);
        let projectionScale = 300 / (300 + node.z); 
        let screenX = cx + node.x * projectionScale;
        let screenY = cy + node.y * projectionScale;
        let alpha = (node.z + radius) / (2 * radius); 
        
        gCtx.fillStyle = `rgba(145, 94, 255, ${alpha + 0.15})`;
        gCtx.beginPath();
        gCtx.arc(screenX, screenY, 2.5 * projectionScale, 0, Math.PI * 2);
        gCtx.fill();
    });
    requestAnimationFrame(drawGlobe);
}

globeCanvas.addEventListener('mousemove', () => { angleX = 0.018; angleY = 0.022; });
globeCanvas.addEventListener('mouseleave', () => { angleX = 0.006; angleY = 0.009; });

createGlobe();
drawGlobe();

// Form Handling
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you, Kaushik will get back to you soon!');
    this.reset();
});