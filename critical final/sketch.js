let painting;
let original;
let ripples = [];

let speed = 3;
let strength = 15;
let waveWidth = 45;

function preload() {
  painting = loadImage("painting.jpg");
}

function setup() {
  let scale = min(
    windowWidth / painting.width,
    windowHeight / painting.height,
    1
  );

  createCanvas(
    floor(painting.width * scale),
    floor(painting.height * scale)
  );

  pixelDensity(1);

  original = painting.get();
  original.resize(width, height);
  original.loadPixels();
}

function draw() {
  image(original, 0, 0);

  if (ripples.length === 0) {
    return;
  }

  loadPixels();

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let offsetX = 0;
      let offsetY = 0;

      for (let ripple of ripples) {
        let dx = x - ripple.x;
        let dy = y - ripple.y;
        let d = dist(x, y, ripple.x, ripple.y);

        let distance = d - ripple.radius;

        if (abs(distance) < waveWidth && d > 0) {
          let fade = 1 - abs(distance) / waveWidth;

          let wave = sin(distance * 0.18)
            * strength
            * fade
            * ripple.life;

          offsetX += dx / d * wave;
          offsetY += dy / d * wave;
        }
      }

      let sx = constrain(round(x + offsetX), 0, width - 1);
      let sy = constrain(round(y + offsetY), 0, height - 1);

      let source = (sy * width + sx) * 4;
      let target = (y * width + x) * 4;

      pixels[target] = original.pixels[source];
      pixels[target + 1] = original.pixels[source + 1];
      pixels[target + 2] = original.pixels[source + 2];
      pixels[target + 3] = original.pixels[source + 3];
    }
  }

  updatePixels();

  for (let ripple of ripples) {
    ripple.radius += speed;
    ripple.life -= 0.008;
  }

  ripples = ripples.filter(ripple => ripple.life > 0);
}

function mousePressed() {
  if (
    mouseX >= 0 && mouseX < width &&
    mouseY >= 0 && mouseY < height
  ) {
    ripples.push({
      x: mouseX,
      y: mouseY,
      radius: 0,
      life: 1
    });
  }
}