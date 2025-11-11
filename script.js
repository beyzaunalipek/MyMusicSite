// Basit animasyon: kutuyu sağa sola hareket ettir
let box = document.getElementById("animateBox");
let pos = 0;
let direction = 1;

function animate() {
    if (pos > 200 || pos < 0) direction *= -1;
    pos += 2 * direction;
    box.style.left = pos + "px";
    requestAnimationFrame(animate);
}

animate();
