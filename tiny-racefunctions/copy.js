let racerXs = [10, 20, 60, 20, 10];
let racrYs = [30, 40, 50, 20, 30];
let startY = 40;
let yStep = 70;
let finishX = 560

function setup() {
  createCanvas(600, 200);
  drawRacer (40,50);
  drawRacer (100,100);
}
function drawRacer (x,y) { rect (x,y,32,12); 
    circle(x+8, y+12, 10)
}