// ============================================================
// Week 2 Example 2: Platformer with Platforms Array
// ============================================================

// ------------------------------------------------------------
// PLATFORMS ARRAY — modified + one special platform
// ------------------------------------------------------------
let platforms = [
  { x: 0, y: 410, w: 800, h: 40 }, // ground
  { x: 100, y: 320, w: 140, h: 16 },
  { x: 300, y: 250, w: 160, h: 16 },
  { x: 520, y: 180, w: 140, h: 16 },
  { x: 180, y: 140, w: 120, h: 16 },

  // NEW SPECIAL PLATFORM (super jump)
  { x: 420, y: 300, w: 140, h: 16, type: "superJump" },
];

let bgImage;
let chImage;

// ------------------------------------------------------------
// PLAYER OBJECT
// ------------------------------------------------------------
let player = {
  x: 100,
  y: 100,

  vx: 0,
  vy: 0,

  r: 20,

  speed: 0.55,
  maxSpeed: 4.5,
  jumpForce: -12,
  friction: 0.78,

  onGround: false,
};

// ------------------------------------------------------------
const GRAVITY = 0.6;
const PLATFORM_COLOR = [255, 160, 50];

// ------------------------------------------------------------
// MUST COME FIRST — loads images before setup()
// ------------------------------------------------------------
function preload() {
  bgImage = loadImage("assets/images/sushiGoBackground.jpeg");
  chImage = loadImage("assets/images/celesteCharacter.png");
}

// ============================================================
function setup() {
  createCanvas(800, 450);
  player.y = platforms[0].y - player.r;
}

// ============================================================
function draw() {
  background(50);
  image(bgImage, 398, 227, width, height);

  handleInput();
  applyPhysics();
  resolvePlatformCollisions();

  drawPlatforms();
  drawPlayer();
  drawHUD();
}

// ------------------------------------------------------------
function handleInput() {
  if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) {
    player.vx -= player.speed;
  }
  if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) {
    player.vx += player.speed;
  }

  player.vx = constrain(player.vx, -player.maxSpeed, player.maxSpeed);

  if (
    !keyIsDown(LEFT_ARROW) &&
    !keyIsDown(65) &&
    !keyIsDown(RIGHT_ARROW) &&
    !keyIsDown(68)
  ) {
    player.vx *= player.friction;
  }

  if ((keyIsDown(UP_ARROW) || keyIsDown(87)) && player.onGround) {
    player.vy = player.jumpForce;
    player.onGround = false;
  }
}

// ------------------------------------------------------------
function applyPhysics() {
  player.vy += GRAVITY;

  player.x += player.vx;
  player.y += player.vy;

  player.x = constrain(player.x, player.r, width - player.r);

  if (player.y > height + 100) {
    player.x = 100;
    player.y = platforms[0].y - player.r;
    player.vx = 0;
    player.vy = 0;
  }

  player.onGround = false;
}

// ------------------------------------------------------------
function resolvePlatformCollisions() {
  for (let i = 0; i < platforms.length; i++) {
    let p = platforms[i];

    let playerLeft = player.x - player.r;
    let playerRight = player.x + player.r;
    let playerBottom = player.y + player.r;

    let platLeft = p.x;
    let platRight = p.x + p.w;
    let platTop = p.y;

    let overlapsHorizontally = playerRight > platLeft && playerLeft < platRight;

    let landingOnTop =
      player.vy >= 0 && playerBottom >= platTop && playerBottom <= platTop + 20;

    if (overlapsHorizontally && landingOnTop) {
      player.y = platTop - player.r;
      player.vy = 0;
      player.onGround = true;

      if (p.type === "superJump") {
        player.vy = -20;
      }
    }
  }
}

// ------------------------------------------------------------
function drawPlatforms() {
  noStroke();

  for (let i = 0; i < platforms.length; i++) {
    let p = platforms[i];

    if (p.type === "superJump") {
      fill(100, 200, 255);
    } else {
      fill(PLATFORM_COLOR);
    }

    rect(p.x, p.y, p.w, p.h, 6);
  }
}

// ------------------------------------------------------------
function drawPlayer() {
  imageMode(CENTER);
  image(chImage, player.x, player.y, player.r * 2, player.r * 2);
}

// ------------------------------------------------------------
function drawHUD() {
  fill(180);
  noStroke();
  textSize(13);
  textAlign(LEFT);
  text("Move: Arrow Keys or WASD   Jump: W or Up Arrow", 16, 24);
}
