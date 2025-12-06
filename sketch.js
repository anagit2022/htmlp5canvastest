let canvas;
let canvasActive = false;
let msg = "This is a p5 canvas";
let count=0;
const menuScreen = document.getElementById("menuScreen");
const p5Screen = document.getElementById("p5Screen");

document.getElementById("showCanvasBtn").onclick = () => {
  menuScreen.style.display = "none";
  p5Screen.style.display = "block";
  startCanvas();
};

document.getElementById("backBtn").onclick = () => {
  p5Screen.style.display = "none";
  menuScreen.style.display = "flex";
  removeCanvas();
}

function setup() {
  // Do NOT create automatically
}

function startCanvas() {
  if (!canvasActive) {
    canvas = createCanvas(windowWidth, windowHeight);
    canvas.parent("p5Screen");
    canvasActive = true;
  }
}

function removeCanvas() {
  if (canvasActive) {
    canvas.remove();
    canvasActive = false;
  }
}

function draw() {
  if (!canvasActive) return;

  background(30, 60, 200);
  textAlign(CENTER, CENTER);
  textSize(32);
  fill(255);
  text(msg, width / 2, height / 2);
  text(count, 300, 300);
}

function windowResized() {
  if (canvasActive) resizeCanvas(windowWidth, windowHeight);
}
function mousePressed(){
  count= count+1;
}