const STORAGE_KEY = "adviento_ambar_v1";
let diasVistos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

const urlParams = new URLSearchParams(window.location.search);
const isPreview = urlParams.get("preview") === "true";

function getDiaDisponible() {
  if (isPreview) return 31;
  const hoy = new Date();
  if (hoy.getMonth() === 11) {
    return hoy.getDate();
  }
  return 0;
}

function init() {
  if (CONFIG.usarContrasena && !sessionStorage.getItem("unlocked")) {
    document.getElementById("lockScreen").classList.remove("hidden");
  }
  renderCalendar();
}

function checkPassword() {
  const input = document.getElementById("passInput").value;
  if (input === CONFIG.contrasena) {
    sessionStorage.setItem("unlocked", "true");
    document.getElementById("lockScreen").classList.add("hidden");
  } else {
    document.getElementById("passError").classList.remove("hidden");
  }
}

function renderCalendar() {
  const grid = document.getElementById("calendarGrid");
  const maxDia = getDiaDisponible();
  grid.innerHTML = "";

  for (let i = 1; i <= 31; i++) {
    const item = CALENDARIO_DATA.find((d) => d && d.dia === i) || {
      dia: i,
      tipo: "nota",
      titulo: `Día ${i} de diciembre`,
      texto: "Un recuerdo especial contigo ❤️"
    };

    const desbloqueado = i <= maxDia;
    const visto = diasVistos.includes(i);
    const esEspecial = i === 24 || i === 31;

    const card = document.createElement("div");
    card.className = `day-card ${desbloqueado ? "unlocked" : "locked"} ${visto ? "opened" : ""} ${esEspecial ? "special" : ""}`;

    let icono = desbloqueado ? (visto ? "✓" : "✨") : "🔒";
    if (i === 24) icono = "🎁";
    if (i === 31) icono = "🥂";

    card.innerHTML = `
      <span class="day-num">${i}</span>
      <span class="day-icon">${icono}</span>
      ${esEspecial ? `<span class="special-label">${i === 24 ? "Navidad" : "Año Nuevo"}</span>` : ""}
    `;

    card.onclick = () => {
      if (!desbloqueado) {
        card.classList.remove("shake");
        void card.offsetWidth;
        card.classList.add("shake");
        showToast(`¡Tranquila! Este día se abre el ${i} de diciembre ❤️`);
        return;
      }
      openDay(item);
    };

    grid.appendChild(card);
  }

  updateStats(maxDia);
}

function openDay(item) {
  if (!diasVistos.includes(item.dia)) {
    diasVistos.push(item.dia);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(diasVistos));
    renderCalendar();
  }

  document.getElementById("modalBadge").textContent = item.especial || `Día ${item.dia} de Diciembre`;
  document.getElementById("modalTitle").textContent = item.titulo;

  const body = document.getElementById("modalBody");
  body.innerHTML = "";

  if (item.tipo === "foto") {
    body.innerHTML = `
      <div class="polaroid">
        <img src="${item.imagen}" alt="Recuerdo día ${item.dia}" style="${item.posicion ? `object-position: ${item.posicion};` : ""}" />
        <p>${item.pieFoto || ""}</p>
      </div>
      <p class="note-text">${item.texto}</p>
    `;
  } else if (item.tipo === "video") {
    body.innerHTML = `
      <div class="polaroid">
        <video src="${item.video}" controls playsinline preload="metadata" style="width:100%; border-radius:3px; max-height:340px; background:#000;"></video>
        <p>${item.pieFoto || ""}</p>
      </div>
      <p class="note-text">${item.texto}</p>
    `;
  } else if (item.tipo === "carta") {
    body.innerHTML = `<div class="letter-paper">${item.texto}</div>`;
  } else if (item.tipo === "regalo") {
    body.innerHTML = `
      <div class="gift-box">
        <h3>🎁 ¡Regalo Físico Desbloqueado!</h3>
        <p style="margin-bottom:10px; font-weight:600; color:#1c2822;">${item.pista}</p>
        <p class="note-text">${item.texto}</p>
      </div>
    `;
    confetti({ particleCount: 95, spread: 70, origin: { y: 0.6 } });
  } else if (item.tipo === "trivia") {
    let preguntasHTML = `<p class="note-text" style="margin-bottom:16px;">${item.texto}</p><div id="triviaContainer">`;

    item.preguntas.forEach((p, qIndex) => {
      preguntasHTML += `
        <div class="trivia-question" id="q-box-${qIndex}">
          <p class="trivia-q-title">${p.pregunta}</p>
          <div class="trivia-options">
            ${p.opciones.map((op, oIndex) => `
              <button class="trivia-btn" onclick="checkTriviaAnswer(${item.dia}, ${qIndex}, ${oIndex}, this)">
                ${op}
              </button>
            `).join("")}
          </div>
        </div>
      `;
    });

    preguntasHTML += `</div><div id="triviaReward" class="trivia-reward hidden"></div>`;
    body.innerHTML = preguntasHTML;
  } else if (item.tipo === "mapa") {
    let mapaHTML = `<p class="note-text" style="margin-bottom:16px;">${item.texto}</p><div class="map-timeline">`;

    item.lugares.forEach((lugar) => {
      mapaHTML += `
        <div class="map-pin-card">
          <div class="map-pin-icon">📍</div>
          <div class="map-pin-content">
            <span class="map-date">${lugar.fecha}</span>
            <h4>${lugar.nombre}</h4>
            ${lugar.imagen ? `<img src="${lugar.imagen}" alt="${lugar.nombre}" class="map-mini-photo" />` : ""}
            <p>${lugar.recuerdo}</p>
            ${lugar.mapsUrl ? `<a href="${lugar.mapsUrl}" target="_blank" rel="noopener noreferrer" class="map-link">Ver en el mapa ↗</a>` : ""}
          </div>
        </div>
      `;
    });

    mapaHTML += `</div>`;
    body.innerHTML = mapaHTML;
  } else if (item.tipo === "rasca") {
    body.innerHTML = `
      <p class="note-text" style="margin-bottom:16px;">${item.texto}</p>
      <div class="scratch-wrapper" id="scratchWrapper">
        <div class="scratch-prize">
          <h3>${item.premioTitulo}</h3>
          ${item.premioImagen ? `<img src="${item.premioImagen}" alt="Premio" class="map-mini-photo" />` : ""}
          <p>${item.premioTexto}</p>
        </div>
        <canvas id="scratchCanvas"></canvas>
      </div>
    `;
  } else {
    body.innerHTML = `<p class="note-text">${item.texto}</p>`;
  }

  if (item.spotifyEmbed) {
    body.innerHTML += `
      <iframe style="border-radius:12px; margin-top:16px;" 
        src="${item.spotifyEmbed}" 
        width="100%" height="152" frameBorder="0" 
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
        loading="lazy">
      </iframe>
    `;
  }

  document.getElementById("modalOverlay").classList.add("active");

  if (item.tipo === "rasca") {
    initScratchCard();
  }
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("active");
  document.getElementById("modalBody").innerHTML = "";
}

function updateStats(maxDia) {
  const hoy = new Date();
  const anio = hoy.getFullYear();
  const inicioHoy = new Date(anio, hoy.getMonth(), hoy.getDate());
  const fecha24 = new Date(anio, 11, 24);
  const fecha31 = new Date(anio, 11, 31);
  const msPorDia = 1000 * 60 * 60 * 24;

  const rest24 = Math.max(0, Math.round((fecha24 - inicioHoy) / msPorDia));
  const rest31 = Math.max(0, Math.round((fecha31 - inicioHoy) / msPorDia));

  document.getElementById("daysTo24").textContent = rest24 === 0 ? "¡Hoy!" : `${rest24} días`;
  document.getElementById("daysTo31").textContent = rest31 === 0 ? "¡Hoy!" : `${rest31} días`;

  const count = diasVistos.length;
  document.getElementById("openedCount").textContent = `${count} / 31`;
  document.getElementById("progressFill").style.width = `${(count / 31) * 100}%`;
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

function checkTriviaAnswer(dia, qIndex, oIndex, btnElement) {
  const item = CALENDARIO_DATA.find((d) => d && d.dia === dia);
  const preguntaObj = item.preguntas[qIndex];
  const box = document.getElementById(`q-box-${qIndex}`);
  const botones = box.querySelectorAll(".trivia-btn");

  if (oIndex === preguntaObj.correcta) {
    botones.forEach((b) => {
      b.disabled = true;
      b.classList.remove("wrong");
    });
    btnElement.classList.add("correct");
    box.dataset.solved = "true";

    const totalPreguntas = item.preguntas.length;
    const resueltas = document.querySelectorAll('.trivia-question[data-solved="true"]').length;

    if (resueltas === totalPreguntas) {
      unlockTriviaReward(item);
    }
  } else {
    btnElement.classList.add("wrong");
    showToast("¡Casi! Intenta con otra opción 😘");
  }
}

function unlockTriviaReward(item) {
  const rewardDiv = document.getElementById("triviaReward");
  const contenido = `
    <div class="gift-box" style="margin-top:18px;">
      <h3>🎉 ${item.recompensaTitulo}</h3>
      ${item.recompensaImagen ? `
        <div class="polaroid" style="margin:14px auto;">
          <img src="${item.recompensaImagen}" alt="Sorpresa" />
          <p>${item.recompensaPie || ""}</p>
        </div>
      ` : ""}
      <p class="note-text">${item.recompensaTexto}</p>
    </div>
  `;
  rewardDiv.innerHTML = contenido;
  rewardDiv.classList.remove("hidden");
  confetti({ particleCount: 95, spread: 70, origin: { y: 0.6 } });
  rewardDiv.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function initScratchCard() {
  const wrapper = document.getElementById("scratchWrapper");
  const canvas = document.getElementById("scratchCanvas");
  if (!wrapper || !canvas) return;

  const ctx = canvas.getContext("2d");
  canvas.width = wrapper.offsetWidth;
  canvas.height = wrapper.offsetHeight;

  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, "#d4af37");
  grad.addColorStop(0.5, "#f3e5ab");
  grad.addColorStop(1, "#c59b27");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#1c2822";
  ctx.font = "bold 18px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("✨ Rasca aquí con tu dedo ✨", canvas.width / 2, canvas.height / 2);

  let rascando = false;
  let revelado = false;

  function obtenerPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clienteX = e.touches ? e.touches[0].clientX : e.clientX;
    const clienteY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clienteX - rect.left,
      y: clienteY - rect.top
    };
  }

  function rascar(e) {
    if (!rascando || revelado) return;
    e.preventDefault();
    const pos = obtenerPos(e);
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 24, 0, Math.PI * 2);
    ctx.fill();
    verificarProgreso();
  }

  function verificarProgreso() {
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparentes = 0;
    const total = pixels.length / 4;

    for (let i = 3; i < pixels.length; i += 16) {
      if (pixels[i] === 0) transparentes++;
    }

    if (transparentes / (total / 4) > 0.5) {
      revelado = true;
      canvas.style.transition = "opacity 0.5s ease";
      canvas.style.opacity = "0";
      setTimeout(() => canvas.remove(), 500);
      confetti({ particleCount: 95, spread: 70, origin: { y: 0.6 } });
    }
  }

  canvas.addEventListener("mousedown", () => (rascando = true));
  window.addEventListener("mouseup", () => (rascando = false));
  canvas.addEventListener("mousemove", rascar);

  canvas.addEventListener("touchstart", (e) => {
    rascando = true;
    rascar(e);
  }, { passive: false });
  canvas.addEventListener("touchend", () => (rascando = false));
  canvas.addEventListener("touchmove", rascar, { passive: false });
}

init();