// Made in discord.gg/codeshare · astra-dev.com.tr
const WORDS = ("the quick brown fox jumps over lazy dog code build ship test debug write read "
  + "function value array object string number return loop break while class import export "
  + "server client network packet stream buffer cache memory thread async await promise").split(" ");

const $ = (id) => document.getElementById(id);
let duration = 30, timeLeft = 30, timer = null, target = "", typedChars = 0, correctChars = 0;

function randomText(n = 60) {
  return Array.from({ length: n }, () => WORDS[Math.floor(Math.random() * WORDS.length)]).join(" ");
}

function render(value = "") {
  $("text").innerHTML = [...target].map((ch, i) => {
    let cls = i === value.length ? "cur" : "";
    if (i < value.length) cls = value[i] === ch ? "ok" : "bad";
    return `<span class="${cls}">${ch}</span>`;
  }).join("");
}

function updateStats() {
  const elapsed = (duration - timeLeft) / 60 || 1 / 60;
  $("wpm").textContent = Math.round(correctChars / 5 / elapsed);
  $("acc").textContent = typedChars ? Math.round((correctChars / typedChars) * 100) : 100;
}

function finish() {
  clearInterval(timer); timer = null;
  $("input").disabled = true;
  const wpm = Number($("wpm").textContent);
  const best = Number(localStorage.getItem("typing-best") || 0);
  if (wpm > best) localStorage.setItem("typing-best", wpm);
  $("best").textContent = Math.max(wpm, best);
}

function reset() {
  clearInterval(timer); timer = null;
  timeLeft = duration; typedChars = 0; correctChars = 0;
  target = randomText();
  $("time").textContent = timeLeft;
  $("input").value = ""; $("input").disabled = false; $("input").focus();
  $("best").textContent = localStorage.getItem("typing-best") || 0;
  updateStats(); render();
}

$("input").addEventListener("input", (e) => {
  if (!timer) {
    timer = setInterval(() => {
      timeLeft--; $("time").textContent = timeLeft; updateStats();
      if (timeLeft <= 0) finish();
    }, 1000);
  }
  const v = e.target.value;
  typedChars = v.length;
  correctChars = [...v].filter((c, i) => c === target[i]).length;
  if (v.length >= target.length - 10) target += " " + randomText(20);
  render(v); updateStats();
});

document.querySelectorAll(".modes button").forEach((b) =>
  b.addEventListener("click", () => {
    document.querySelectorAll(".modes button").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    duration = Number(b.dataset.time);
    reset();
  })
);
$("restart").addEventListener("click", reset);
reset();
