// ===== UBAH DI SINI =====
const TANGGAL = "2027-04-18T00:00:00"; // contoh "2027-03-20T00:00:00" (kosong = 5 detik)
const FOTO = [
  "assets/dita-1.jpg",
  "assets/dita-2.jpg",
  "assets/dita-3.jpg",
  "assets/dita-4.jpg",
  "assets/memory-1.png",
  "assets/memory-2.png",
  "assets/memory-3.png",
  "assets/memory-4.png",
  "assets/memory-5.png",
  "assets/memory-6.png",
  "assets/memory-7.png",
  "assets/memory-8.png",
];

const SURAT = `Happy Birthday, Cantik ♡

Hari ini, aku cuma mau kamu berhenti sebentar dan mengingat sudah sejauh apa kamu melangkah selama ini. Mungkin ada banyak hari ketika kamu merasa capek, lelah, atau bahkan ingin menyerah. Tapi, pada akhirnya, kamu selalu memilih untuk tetap berjalan dan melewati semuanya. Dan menurutku, itu adalah salah satu hal hebat dari dirimu.

Kurang lebih sudah 5 tahun aku mengenal kamu. Selama itu, aku tahu kamu adalah seseorang yang kuat, baik, dan mandiri. Aku tahu banyak hal tentang kamu, bahkan hal-hal kecil yang mungkin nggak semua orang tahu. Aku juga sadar, ngga banyak orang yang punya kepribadian seperti dirimu.

Kalau boleh jujur, setelah hubungan kita selesai saat itu, tanpa sadar aku menjadikan kamu sebagai type of girl yang aku cari. Tapi, semakin aku mengenal orang lain, semakin aku menyadari satu hal. ternyata aku nggak akan pernah bisa menemukan dirimu dalam versi orang lain.

Aku mungkin nggak bisa mendeskripsikan dirimu sesempurna yang kamu minta. Aku juga mungkin nggak selalu pandai menyampaikan apa yang sebenarnya ingin aku katakan. Tapi, ada satu hal yang ingin aku sampaikan. you are perfect just the way you are, at least for me.

Makasih ya, Dut. Makasih karena sudah selalu menjadi dirimu sendiri. Jangan pernah merasa harus menjadi orang lain hanya untuk terlihat lebih baik di mata siapa pun, karena itu dita yang aku kenal.

Once again, happy birthday, Cantik. Stay as wonderful as you are. ♡`;

const UCAPAN =
  "Semoga diumur kamu yang sekarang bisa jauh lebih baik dari sebelumnya dan " +
  "semoga apa yang kamu semogakan terwujud di tahun ini, aamin";

const PENUTUP = [
  "Happy Birthday",
  "wish you all the best",
  "Always & Forever",
];
// ========================

const $ = (selector) => document.querySelector(selector);
const sections = [...document.querySelectorAll("section")];
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let currentSection = 0;
let endingRun = 0;

for (let i = 0; i < 30; i += 1) {
  const heart = document.createElement("i");
  heart.textContent = i % 3 ? "•" : "♥";
  heart.style.cssText =
    `left:${Math.random() * 100}%;` +
    `font-size:${6 + Math.random() * 30}px;` +
    `opacity:${0.1 + Math.random() * 0.4};` +
    `animation-duration:${9 + Math.random() * 14}s;` +
    `animation-delay:-${Math.random() * 20}s`;
  $("#bg").append(heart);
}

function photo(src, style) {
  return (
    `<figure style="${style}">` +
    `<img src="${src}" alt="Foto Dita" loading="lazy">` +
    `</figure>`
  );
}

$("#grid").innerHTML = FOTO.map((src, index) =>
  photo(src, `--r:${index % 2 ? 3 : -3}deg`)
).join("");

const spots = [
  "left:3%;top:12%",
  "right:3%;top:16%",
  "left:6%;bottom:12%",
  "right:6%;bottom:14%",
];

$("#floats").innerHTML = FOTO.slice(0, 4).map((src, index) =>
  photo(
    src,
    `${spots[index]};--r:${index % 2 ? 8 : -8}deg;` +
      `animation-delay:-${index}s`
  )
).join("");

$("#wish").textContent = UCAPAN;

function go(index) {
  if (index < 0 || index >= sections.length) {
    return;
  }

  sections[currentSection].classList.remove("on");
  currentSection = index;
  sections[index].classList.add("on");
  window.scrollTo(0, 0);

  const sectionId = sections[index].id;
  if (sectionId !== "s-voice") {
    $("#voice").pause();
  }
  if (sectionId === "s-letter") {
    typeLetter();
  }
  if (sectionId === "s-hero") {
    celebrate();
  }
  if (sectionId === "s-end") {
    typeEnd(++endingRun);
  }
}

document.querySelectorAll(".next").forEach((button) => {
  button.addEventListener("click", () => go(currentSection + 1));
});

const parsedTarget = TANGGAL ? new Date(TANGGAL).getTime() : Date.now() + 5000;
const target = Number.isNaN(parsedTarget) ? Date.now() + 5000 : parsedTarget;

function tick() {
  const seconds = Math.max(0, Math.ceil((target - Date.now()) / 1000));
  const values = [
    [seconds / 86400, "Hari"],
    [(seconds / 3600) % 24, "Jam"],
    [(seconds / 60) % 60, "Menit"],
    [seconds % 60, "Detik"],
  ];

  $("#clock").innerHTML = values
    .map(([value, label]) =>
      `<div>${String(Math.floor(value)).padStart(2, "0")}<span>${label}</span></div>`
    )
    .join("");

  if (seconds > 0) {
    setTimeout(tick, 250);
  } else {
    $("#s-count .next").hidden = false;
  }
}

tick();

const song = $("#song");
const musicButton = $("#music");

function playSong() {
  const playback = song.play();
  if (playback) {
    playback.catch(() => {
      musicButton.textContent = "♫ Nyalakan musik";
      musicButton.setAttribute(
        "aria-label",
        "Autoplay diblokir browser. Klik untuk menyalakan musik."
      );
    });
  }
}

song.addEventListener("play", () => {
  musicButton.setAttribute("aria-pressed", "true");
  musicButton.textContent = "♫ Musik";
  musicButton.setAttribute("aria-label", "Matikan musik");
});

song.addEventListener("pause", () => {
  musicButton.setAttribute("aria-pressed", "false");
  musicButton.textContent = "♫ Musik";
  musicButton.setAttribute("aria-label", "Nyalakan musik");
});

musicButton.addEventListener("click", () => {
  if (song.paused) {
    playSong();
  } else {
    song.pause();
  }
});

function retryMusicAfterGesture() {
  document.removeEventListener("pointerdown", retryMusicAfterGesture);
  document.removeEventListener("keydown", retryMusicAfterGesture);
  if (song.paused) {
    playSong();
  }
}

document.addEventListener("pointerdown", retryMusicAfterGesture, { once: true });
document.addEventListener("keydown", retryMusicAfterGesture, { once: true });
playSong();

$("#voice").addEventListener("play", () => song.pause());

$("#voice").addEventListener("error", () => {
  $("#voice").hidden = true;
  $("#novoice").hidden = false;
});

const scoops = [...document.querySelectorAll(".scoop")];
const scoopButton = $("#add-scoop");
let scoopCount = 0;

scoopButton.addEventListener("click", () => {
  if (scoopCount >= scoops.length) {
    return;
  }

  scoops[scoopCount].hidden = false;
  scoopCount += 1;
  $("#scoop-status").textContent =
    scoopCount === scoops.length
      ? "Es krimnya siap! Kejutan berikutnya sudah terbuka."
      : `Scoop terkumpul: ${scoopCount} dari ${scoops.length}`;
  $(".ice-cream").setAttribute(
    "aria-label",
    `Es krim dengan ${scoopCount} dari ${scoops.length} scoop`
  );

  if (scoopCount === scoops.length) {
    scoopButton.disabled = true;
    go(currentSection + 1);
  }
});

function playTrumpet() {
  const AudioContextConstructor =
    window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) {
    return;
  }

  const context = new AudioContextConstructor();
  context.resume().catch((error) => {
    console.error("Tidak dapat memutar suara terompet:", error);
  });

  const notes = [392, 523.25, 659.25, 783.99];
  const start = context.currentTime;
  notes.forEach((frequency, index) => {
    const time = start + index * 0.2;
    const oscillator = context.createOscillator();
    const filter = context.createBiquadFilter();
    const volume = context.createGain();

    oscillator.type = "sawtooth";
    oscillator.frequency.setValueAtTime(frequency, time);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2200, time);
    volume.gain.setValueAtTime(0.0001, time);
    volume.gain.exponentialRampToValueAtTime(0.12, time + 0.03);
    volume.gain.setValueAtTime(0.12, time + 0.14);
    volume.gain.exponentialRampToValueAtTime(0.0001, time + 0.19);

    oscillator.connect(filter);
    filter.connect(volume);
    volume.connect(context.destination);
    oscillator.start(time);
    oscillator.stop(time + 0.2);
  });
}

function celebrate() {
  const celebration = $("#celebration");
  celebration.hidden = false;
  celebration.classList.add("show");

  for (let index = 0; index < 36; index += 1) {
    const confetti = document.createElement("i");
    confetti.className = "confetti";
    confetti.style.left = `${Math.random() * 100}%`;
    confetti.style.top = `${35 + Math.random() * 35}%`;
    confetti.style.setProperty(
      "--dx",
      `${(Math.random() - 0.5) * 70}vw`
    );
    confetti.style.setProperty("--dy", `${45 + Math.random() * 55}vh`);
    confetti.style.setProperty("--delay", `${Math.random() * 0.25}s`);
    confetti.style.backgroundColor = `hsl(${Math.random() * 360} 80% 65%)`;
    celebration.append(confetti);
  }

  playTrumpet();
  window.setTimeout(() => {
    celebration.hidden = true;
    celebration.classList.remove("show");
    celebration.querySelectorAll(".confetti").forEach((piece) => piece.remove());
  }, 2200);
}

let letterTyped = false;

async function typeLetter() {
  if (letterTyped) {
    return;
  }

  letterTyped = true;
  const letter = $("#letter");

  for (const character of SURAT) {
    letter.textContent += character;
    letter.scrollTop = letter.scrollHeight;
    await wait(28);
  }

  $("#s-letter .next").hidden = false;
}

async function typeEnd(run) {
  const ending = $("#type");

  for (const [index, text] of PENUTUP.entries()) {
    for (let length = 1; length <= text.length; length += 1) {
      if (run !== endingRun) {
        return;
      }

      ending.textContent = text.slice(0, length);
      await wait(110);
    }

    if (index < PENUTUP.length - 1) {
      await wait(1600);
    }
  }
}

$("#again").addEventListener("click", () => window.location.reload());
