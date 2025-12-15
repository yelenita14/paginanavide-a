document.getElementById("year").textContent = new Date().getFullYear();

// Cuenta regresiva
const christmas = new Date(new Date().getFullYear(), 11, 25);
setInterval(() => {
    const now = new Date();
    const diff = christmas - now;

    days.textContent = Math.floor(diff / (1000*60*60*24));
    hours.textContent = Math.floor((diff / (1000*60*60)) % 24);
    minutes.textContent = Math.floor((diff / (1000*60)) % 60);
    seconds.textContent = Math.floor((diff / 1000) % 60);
}, 1000);

// Deseos
function saveWish() {
    const wish = wishInput.value.trim();
    wishResult.textContent = wish
        ? `✨ Tu deseo navideño: "${wish}" ✨`
        : "Escribe un deseo primero 💫";
}

// Nieve
const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
}
resize();

let flakes = Array.from({length: 160}, () => ({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    r: Math.random()*3+1,
    d: Math.random()*1.5+0.5
}));

function snow() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = "white";
    flakes.forEach(f=>{
        ctx.beginPath();
        ctx.arc(f.x,f.y,f.r,0,Math.PI*2);
        ctx.fill();
        f.y += f.d;
        if(f.y > canvas.height){
            f.y = 0;
            f.x = Math.random()*canvas.width;
        }
    });
    requestAnimationFrame(snow);
}
snow();
