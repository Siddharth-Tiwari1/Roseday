// Create shareable link
function createLink() {
    const yourName = document.getElementById("yourName").value.trim();
    const theirName = document.getElementById("theirName").value.trim();

    if (!yourName || !theirName) {
        alert("Please enter both names 💗");
        return;
    }

    const url =
        window.location.origin +
        window.location.pathname +
        `?from=${encodeURIComponent(yourName)}&to=${encodeURIComponent(theirName)}`;

    const result = document.getElementById("result");
    result.innerHTML = `
    <p style="margin-top:10px;">💌 Your Rose Day link is ready</p>
    <a href="${url}" target="_blank">${url}</a>
  `;

    result.style.animation = "fadeIn 1s ease";
}

// Read link parameters
const params = new URLSearchParams(window.location.search);
const from = params.get("from");
const to = params.get("to");

// Show rose message page
if (from && to) {
    document.body.innerHTML = `
    <div class="floating-roses">
      <span>🌹</span>
      <span>🌸</span>
      <span>❤️</span>
      <span>🌹</span>
      <span>💖</span>
    </div>

    <div class="card rose-card">
      <h1>🌹 Happy Rose Day 🌹</h1>
      <p class="from-text">${from}</p>
      <p>sent a rose to</p>
      <h2 class="to-text">${to} ❤️</h2>
      <p class="small-text">Made with love 💗</p>
    </div>
  `;
}

// Fade animation
const style = document.createElement("style");
style.innerHTML = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.rose-card {
  animation: fadeIn 1.2s ease;
}
`;
document.head.appendChild(style);