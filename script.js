// ====== Preloader animation ======
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  const car = document.getElementById("car");
  let pos = -150;
  const drive = setInterval(() => {
    pos += 5;
    car.style.left = pos + "px";
    if (pos > window.innerWidth) {
      clearInterval(drive);
      preloader.style.display = "none";
    }
  }, 20);
});

// ====== Music controls ======
const music = document.getElementById("music");
document.getElementById("playMusic").addEventListener("click", () => {
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
});

// ====== Hearts effect toggle ======
let heartsActive = true;
document.getElementById("toggleHearts").addEventListener("click", () => {
  heartsActive = !heartsActive;
});

// ====== Hearts canvas ======
const heartCanvas = document.getElementById("heart-canvas");
const ctx = heartCanvas.getContext("2d");
heartCanvas.width = window.innerWidth;
heartCanvas.height = window.innerHeight;

let hearts = [];
class Heart {
  constructor() {
    this.x = Math.random() * heartCanvas.width;
    this.y = heartCanvas.height + 20;
    this.size = Math.random() * 20 + 10;
    this.speed = Math.random() * 1 + 0.5;
    this.color = "rgba(255,105,180,0.7)";
  }
  draw() {
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.bezierCurveTo(this.x - this.size/2, this.y - this.size/2, this.x - this.size, this.y + this.size/3, this.x, this.y + this.size);
    ctx.bezierCurveTo(this.x + this.size, this.y + this.size/3, this.x + this.size/2, this.y - this.size/2, this.x, this.y);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
  update() {
    this.y -= this.speed;
    if (this.y < -this.size) {
      this.x = Math.random() * heartCanvas.width;
      this.y = heartCanvas.height + this.size;
    }
    this.draw();
  }
}

function animateHearts() {
  ctx.clearRect(0,0,heartCanvas.width,heartCanvas.height);
  if (heartsActive) {
    if (hearts.length < 50) {
      hearts.push(new Heart());
    }
    hearts.forEach(h => h.update());
  }
  requestAnimationFrame(animateHearts);
}
animateHearts();

// ====== Surprise button ======
document.getElementById("surpriseBtn").addEventListener("click", () => {
  alert("Bất ngờ nhé 💖 Anh yêu em!");
});

// ====== Gift open ======
document.getElementById("gift").addEventListener("click", openGift);
document.getElementById("openGift").addEventListener("click", openGift);
function openGift() {
  document.getElementById("name3d").style.display = "block";
  document.getElementById("nameSpan").innerText = "💗 Em yêu 💗";
}

// ====== Quiz ======
const quizData = [
  { q: "Ngày đầu mình quen nhau là ngày nào?", a: ["1/7", "12/7", "8/7"], correct: 2 },
  { q: "Món ăn em thích nhất?", a: ["Pizza", "Lẩu", "Kem","món nào cũng ăn"], correct: 3 },
  { q: "em sẽ yêu anh thật chứ?", a: ["có", "không", "sơ sơ","trả lời ở mess"], correct: 3 },
];
const quizContainer = document.getElementById("quiz");
quizData.forEach((item,i) => {
  const div = document.createElement("div");
  div.innerHTML = `<p>${item.q}</p>` + item.a.map((opt,j) =>
    `<label><input type="radio" name="q${i}" value="${j}"> ${opt}</label>`).join("<br>");
  quizContainer.appendChild(div);
});

document.getElementById("submitQuiz").addEventListener("click", () => {
  let score = 0;
  quizData.forEach((item,i) => {
    const val = document.querySelector(`input[name="q${i}"]:checked`);
    if (val && parseInt(val.value) === item.correct) score++;
  });
  alert(`Em làm đúng ${score}/${quizData.length} câu!`);
});
