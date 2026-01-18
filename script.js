var startBtn = document.getElementById("start-btn");
var bgMusic = document.getElementById("bg-music");
var introScreen = document.getElementById("intro-screen");
var photosScreen = document.getElementById("photos-screen");
var textsScreen = document.getElementById("texts-screen");
var proposalScreen = document.getElementById("proposal-screen");
var photosContainer = document.getElementById("photos-container");
var textContainer = document.getElementById("text-container");
var yesBtn = document.getElementById("yes-btn");
var noBtn = document.getElementById("no-btn");
var celebrationOverlay = document.getElementById("celebration-overlay");
var backgroundHearts = document.getElementById("background-hearts");

var photos = [
  {
    src: "WhatsApp Image 2026-01-18 at 02.47.54.jpeg",
    effect: "photo-fade",
    duration: 4200
  },
  {
    src: "WhatsApp Image 2026-01-18 at 02.48.29.jpeg",
    effect: "photo-slide",
    duration: 4200
  },
  
];

var textSequence = [
  {
    text: "Seneler geçti ama kalbim hep sadece seni sevdi",
    hold: 6000
  },
  {
    text: "Gözlerinin parıltısı hiç değişmedi, içimdeki aşk da",
    hold: 6000
  },
  {
    text: "Yıllar geçti… ama ben hâlâ ilk günkü gibi sana aşığım",
    hold: 9000
  },
  {
    text: "Ve şimdi sana kalbimin içinden bir şey söylemek istiyorum",
    hold: 9000
  }
];

var noBtnEscapeCount = 0;
var noBtnMaxEscapes = 6;
var experienceStarted = false;

function showScreen(target) {
  var screens = [introScreen, photosScreen, textsScreen, proposalScreen];
  screens.forEach(function (screen) {
    if (screen === target) {
      screen.classList.add("active");
    } else {
      screen.classList.remove("active");
    }
  });
}

function wait(ms) {
  return new Promise(function (resolve) {
    setTimeout(resolve, ms);
  });
}

function startMusic() {
  if (!bgMusic) {
    return;
  }
  bgMusic.currentTime = 0;
  bgMusic.volume = 0.9;
  var playPromise = bgMusic.play();
  if (playPromise && typeof playPromise.then === "function") {
    playPromise.catch(function () {});
  }
}

function createPhotoElement(photo) {
  var frame = document.createElement("div");
  frame.className = "photo-frame";
  var img = document.createElement("img");
  img.src = photo.src;
  img.alt = "";
  img.className = "photo " + photo.effect;
  frame.appendChild(img);
  return frame;
}

async function playPhotoSequence() {
  showScreen(photosScreen);
  photosContainer.innerHTML = "";
  for (var i = 0; i < photos.length; i++) {
    var photo = photos[i];
    var frame = createPhotoElement(photo);
    photosContainer.appendChild(frame);
    var image = frame.querySelector("img");
    image.classList.add("photo-visible");
    await wait(photo.duration - 800);
    image.classList.add("photo-dim");
    await wait(800);
    photosContainer.removeChild(frame);
  }
}

async function typeText(text) {
  textContainer.textContent = "";
  for (var i = 0; i < text.length; i++) {
    textContainer.textContent += text[i];
    await wait(60);
  }
}

async function playTextSequence() {
  showScreen(textsScreen);
  for (var i = 0; i < textSequence.length; i++) {
    var item = textSequence[i];
    await typeText(item.text);
    await wait(item.hold);
  }
}

function startBackgroundHearts() {
  var count = 22;
  for (var i = 0; i < count; i++) {
    var heart = document.createElement("div");
    heart.className = "background-heart";
    var left = Math.random() * 100;
    var top = 20 + Math.random() * 60;
    var duration = 6000 + Math.random() * 5000;
    var delay = Math.random() * -duration;
    heart.style.left = left + "%";
    heart.style.top = top + "%";
    heart.style.animationDuration = duration + "ms";
    heart.style.animationDelay = delay + "ms";
    var scale = 0.6 + Math.random() * 0.9;
    heart.style.transform = "scale(" + scale + ")";
    backgroundHearts.appendChild(heart);
  }
}

function moveNoButton() {
  if (noBtnEscapeCount >= noBtnMaxEscapes || noBtn.classList.contains("disabled")) {
    return;
  }
  noBtnEscapeCount += 1;
  var container = proposalScreen.querySelector(".proposal-content");
  var rectContainer = container.getBoundingClientRect();
  var rectButton = noBtn.getBoundingClientRect();
  var maxLeft = rectContainer.width - rectButton.width - 16;
  var maxTop = rectContainer.height - rectButton.height - 16;
  var newLeft = Math.random() * maxLeft;
  var newTop = Math.random() * maxTop;
  noBtn.style.position = "absolute";
  noBtn.style.left = newLeft + "px";
  noBtn.style.top = newTop + "px";
  noBtn.style.transform = "translate(0, 0)";
  if (noBtnEscapeCount >= noBtnMaxEscapes) {
    noBtn.classList.add("disabled");
    noBtn.textContent = "Olmaz";
  }
}

function createCelebrationHeart() {
  var heart = document.createElement("div");
  heart.className = "celebration-heart";
  var left = 10 + Math.random() * 80;
  var top = 40 + Math.random() * 20;
  heart.style.left = left + "%";
  heart.style.top = top + "%";
  celebrationOverlay.appendChild(heart);
  setTimeout(function () {
    celebrationOverlay.removeChild(heart);
  }, 2600);
}

function createConfettiPiece() {
  var piece = document.createElement("div");
  piece.className = "confetti-piece";
  var left = Math.random() * 100;
  piece.style.left = left + "%";
  piece.style.top = "-40px";
  var colors = ["#ff7aa2", "#ffd38a", "#4bb3ff", "#ffffff"];
  var color = colors[Math.floor(Math.random() * colors.length)];
  piece.style.background = color;
  celebrationOverlay.appendChild(piece);
  setTimeout(function () {
    celebrationOverlay.removeChild(piece);
  }, 2600);
}

function triggerCelebration() {
  introScreen.classList.remove("active");
  photosScreen.classList.remove("active");
  textsScreen.classList.remove("active");
  proposalScreen.classList.remove("active");
  celebrationOverlay.classList.add("active");
  var heartBurstCount = 22;
  for (var i = 0; i < heartBurstCount; i++) {
    setTimeout(createCelebrationHeart, 80 * i);
  }
  var confettiCount = 40;
  for (var j = 0; j < confettiCount; j++) {
    setTimeout(createConfettiPiece, 40 * j);
  }
}

async function startExperience() {
  if (experienceStarted) {
    return;
  }
  experienceStarted = true;
  startMusic();
  showScreen(photosScreen);
  await playPhotoSequence();
  await playTextSequence();
  showScreen(proposalScreen);
  startBackgroundHearts();
}

if (startBtn) {
  startBtn.addEventListener("click", function () {
    introScreen.classList.remove("active");
    setTimeout(function () {
      startExperience();
    }, 260);
  });
}

if (noBtn) {
  noBtn.addEventListener("mouseenter", moveNoButton);
  noBtn.addEventListener("click", moveNoButton);
}

if (yesBtn) {
  yesBtn.addEventListener("click", function () {
    triggerCelebration();
  });
}
