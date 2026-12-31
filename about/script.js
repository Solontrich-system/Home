const ring = document.getElementById("ring");
const bytes = Uint8Array.from(atob(WASM_B64), c => c.charCodeAt(0));

WebAssembly.instantiate(bytes).then(({ instance }) => {
  const rust = instance.exports;
  let speed = 0, angle = 0, last = 0;

  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    angle = rust.turn(angle, speed, dt);
    speed = rust.slow(speed, dt);
    ring.style.transform = `rotate(${angle}deg)`;
    if (speed) requestAnimationFrame(frame);
  }

  document.getElementById("spin").addEventListener("click", () => {
    const idle = !speed;
    speed = rust.kick(speed);
    if (idle) { last = performance.now(); requestAnimationFrame(frame); }
  });
}).catch(err => console.error("Rust module did not load:", err));
