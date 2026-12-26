import type { RobotOutfit } from "../seasonal/robot";

export const sceneWidth = 560;
export const sceneHeight = 432;
export const stillTime = 5.8;

const cycle = 10.8;
const ground = 351;
const amber = "#ffc885";
const navy = "#152433";

type Brush = CanvasRenderingContext2D;
type Keyframe = readonly [time: number, value: number];

function progress(time: number, start: number, end: number) {
  return Math.max(0, Math.min(1, (time - start) / (end - start)));
}

function ease(t: number) {
  return t * t * (3 - 2 * t);
}

function sample(time: number, frames: readonly Keyframe[], curve = ease) {
  for (let i = 1; i < frames.length; i++) {
    const [end, next] = frames[i];
    if (time > end) continue;
    const [start, previous] = frames[i - 1];
    return previous + (next - previous) * curve(progress(time, start, end));
  }
  return frames[frames.length - 1][1];
}

function ellipse(g: Brush, x: number, y: number, rx: number, ry: number, color: string) {
  g.fillStyle = color;
  g.beginPath();
  g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  g.fill();
}

function box(g: Brush, x: number, y: number, w: number, h: number, r: number, color: string | CanvasGradient) {
  g.fillStyle = color;
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fill();
}

function line(g: Brush, color: string | CanvasGradient, width: number, points: readonly number[]) {
  g.strokeStyle = color;
  g.lineWidth = width;
  g.beginPath();
  g.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) g.lineTo(points[i], points[i + 1]);
  g.stroke();
}

function drawSky(g: Brush) {
  const sky = g.createLinearGradient(0, 5, 40, 355);
  sky.addColorStop(0, "#111d2d");
  sky.addColorStop(.49, "#202e3f");
  sky.addColorStop(1, "#675968");
  g.fillStyle = sky;
  g.fillRect(0, 0, sceneWidth, sceneHeight);

  const haze = g.createRadialGradient(428, 250, 10, 428, 250, 228);
  haze.addColorStop(0, "#d4937047");
  haze.addColorStop(1, "#d4937000");
  g.fillStyle = haze;
  g.fillRect(0, 0, sceneWidth, sceneHeight);

  let seed = 268;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 160; i++) {
    const x = random() * sceneWidth;
    const y = random() * 298;
    const r = .25 + random() ** 4 * 1.35;
    g.globalAlpha = .12 + random() * .52;
    ellipse(g, x, y, r, r, i % 5 === 0 ? "#ffd4ad" : "#d6e7ed");
  }
  g.globalAlpha = 1;

  g.save();
  g.translate(418, 133);
  g.rotate(-.39);
  g.lineWidth = 1;
  g.strokeStyle = "#d3b6aa71";
  g.beginPath();
  g.ellipse(0, 0, 90, 19, 0, 0, Math.PI * 2);
  g.stroke();
  const planet = g.createLinearGradient(-32, -30, 32, 44);
  planet.addColorStop(0, "#f3c5a0");
  planet.addColorStop(.5, "#b48d8c");
  planet.addColorStop(1, "#605a6c");
  g.fillStyle = planet;
  g.beginPath();
  g.arc(0, 0, 48, 0, Math.PI * 2);
  g.fill();
  g.save();
  g.clip();
  ellipse(g, -12, -19, 65, 5, "#ffe0bb36");
  ellipse(g, 17, 4, 63, 4, "#ffe0bb32");
  ellipse(g, 6, 23, 63, 7, "#534d662c");
  g.restore();
  g.strokeStyle = "#edc8aaab";
  g.beginPath();
  g.ellipse(0, 0, 90, 19, 0, 0, Math.PI);
  g.stroke();
  g.restore();

  g.fillStyle = "#3d4657";
  g.beginPath();
  g.moveTo(0, 308);
  g.lineTo(39, 279);
  g.lineTo(77, 283);
  g.lineTo(112, 263);
  g.lineTo(133, 261);
  g.lineTo(197, 291);
  g.quadraticCurveTo(263, 311, 333, 294);
  g.lineTo(396, 263);
  g.lineTo(432, 272);
  g.lineTo(484, 251);
  g.lineTo(527, 258);
  g.lineTo(560, 249);
  g.lineTo(560, 432);
  g.lineTo(0, 432);
  g.fill();

  g.fillStyle = "#2c3c4c";
  g.beginPath();
  g.moveTo(0, 306);
  g.quadraticCurveTo(97, 294, 165, 323);
  g.quadraticCurveTo(224, 346, 305, 319);
  g.quadraticCurveTo(439, 281, 560, 306);
  g.lineTo(560, 432);
  g.lineTo(0, 432);
  g.fill();

  const dust = g.createLinearGradient(0, 333, 0, 432);
  dust.addColorStop(0, "#495260");
  dust.addColorStop(1, "#1e2c3b");
  g.fillStyle = dust;
  g.beginPath();
  g.moveTo(0, 354);
  g.bezierCurveTo(124, 307, 177, 347, 289, 347);
  g.bezierCurveTo(402, 347, 481, 316, 560, 340);
  g.lineTo(560, 432);
  g.lineTo(0, 432);
  g.fill();

  for (let i = 0; i < 200; i++) {
    const x = random() * sceneWidth;
    const y = 356 + random() * 76;
    const size = .45 + random() ** 3 * 4;
    ellipse(g, x, y, size * 1.6, size * .5, i % 3 === 0 ? "#c0c5cd24" : "#101e303b");
  }
  for (const [x, y, size] of [[69, 364, 16], [160, 391, 31], [432, 371, 19], [383, 414, 35], [37, 417, 22]]) {
    ellipse(g, x, y + 1, size + 2, size * .22, "#75808750");
    ellipse(g, x, y - 1, size, size * .18, "#1a273757");
  }
}

function drawStar(g: Brush, x: number, y: number, radius: number, angle: number) {
  g.save();
  g.translate(x, y);
  const glow = g.createRadialGradient(0, 0, 0, 0, 0, radius * 3.4);
  glow.addColorStop(0, "#ffce8ca6");
  glow.addColorStop(.32, "#ffad5554");
  glow.addColorStop(1, "#ffad5500");
  g.fillStyle = glow;
  g.beginPath();
  g.arc(0, 0, radius * 3.4, 0, Math.PI * 2);
  g.fill();
  g.rotate(angle);
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const theta = (i * Math.PI / 5) - Math.PI / 2;
    const reach = i % 2 === 0 ? radius : radius * .48;
    const px = Math.cos(theta) * reach;
    const py = Math.sin(theta) * reach;
    if (i === 0) g.moveTo(px, py);
    else g.lineTo(px, py);
  }
  g.closePath();
  g.lineJoin = "round";
  g.strokeStyle = amber;
  g.lineWidth = 2;
  g.stroke();
  g.fillStyle = "#fff0b7";
  g.fill();
  g.restore();
}

// Fall, bounce, hover by the rover's glove, lift the rover, then escape.
const starX: Keyframe[] = [
  [0, -95], [.55, -40], [2.12, 214], [2.65, 231], [5.1, 231], [6.2, 258], [6.55, 267], [7.35, 474],
];
const starY: Keyframe[] = [
  [0, 82], [.55, 110], [2.12, 340], [2.37, 306], [2.65, 330], [3.3, 306],
  [5.1, 305], [6.2, 224], [6.55, 205], [7.35, 67],
];
const robotX: Keyframe[] = [[0, 328], [2.62, 328], [3.9, 290], [5.1, 290], [6.5, 327], [7.05, 338]];
const robotLift: Keyframe[] = [[0, 0], [5.15, 0], [6.48, 93], [6.7, 96], [7.46, 0]];
const reachFrames: Keyframe[] = [[0, 0], [3.6, 0], [4.48, 1], [6.52, 1], [7.5, 0]];

function drawRover(g: Brush, time: number, outfit?: RobotOutfit) {
  // The return to the starting mark is hidden in the rover's little victory step.
  const x = sample(time, robotX) - 10 * ease(progress(time, 8.85, 10.25));
  const lift = sample(time, robotLift);
  const walking = (ease(progress(time, 2.62, 2.82)) - ease(progress(time, 3.7, 3.9)))
    + (ease(progress(time, 8.85, 9.05)) - ease(progress(time, 10.05, 10.25)));
  const stride = Math.sin(time * Math.PI * 6) * walking * 9;
  const reach = sample(time, reachFrames);
  const wave = ease(progress(time, 7.63, 7.91)) - ease(progress(time, 8.63, 8.9));
  const impact = Math.sin(Math.PI * progress(time, 7.46, 7.83));
  ellipse(g, x + 5, ground + 4, 55 - lift * .12, 10, `rgba(10, 20, 32, ${.38 - lift * .002})`);

  g.save();
  g.translate(x, ground - lift);
  g.rotate(-.095 * reach + .035 * wave);
  g.lineCap = "round";
  const antenna = Math.sin(time / cycle * Math.PI * 10) * 2 + stride * .65;
  const motion = { time, sway: antenna };
  outfit?.behind?.(g, motion);
  for (const side of [-1, 1]) {
    const leg = side * 18;
    const foot = leg + stride * side + lift * side * .09;
    const footY = -Math.max(0, stride * side) * .55;
    line(g, "#223343", 9, [leg, -32, leg + (foot - leg) * .5, -12, foot, footY - 8]);
    box(g, foot - 11, footY - 12, 23, 11, 4, "#7e9aaa");
    box(g, foot - 12, footY - 5, 25, 5, 2, "#172536");
  }

  g.translate(0, Math.abs(stride) * -.28 + impact * 7 + Math.sin(time / cycle * Math.PI * 8) * .75);
  const gloveX = -46 - 13 * reach;
  const gloveY = -29 - 27 * reach;
  const waveY = -31 - 69 * wave;
  const waveX = 45 + wave * (8 + Math.sin(time * Math.PI * 7) * 7);
  line(g, "#172b3c", 12, [-25, -54, -41, -45 - 8 * reach, gloveX, gloveY]);
  line(g, "#adbfc7", 6, [-25, -55, -41, -45 - 8 * reach, gloveX, gloveY]);
  line(g, "#172b3c", 12, [25, -55, 42, -47, waveX, waveY]);
  line(g, "#adbfc7", 6, [25, -55, 42, -47, waveX, waveY]);
  ellipse(g, gloveX, gloveY, 7, 8, amber);
  ellipse(g, waveX, waveY, 7, 8, amber);

  const metal = g.createLinearGradient(-45, -114, 44, -12);
  metal.addColorStop(0, "#e3e9e7");
  metal.addColorStop(.48, "#b1c0c5");
  metal.addColorStop(1, "#678394");
  box(g, -29, -66, 58, 46, 12, navy);
  box(g, -27, -65, 54, 42, 11, metal);
  box(g, -14, -48, 28, 11, 4, "#2d4657");
  box(g, -10, -45, 10 + 9 * reach, 4, 2, amber);
  box(g, -45, -115, 90, 56, 16, navy);
  box(g, -43, -115, 86, 52, 15, metal);
  box(g, -34, -107, 68, 34, 10, "#152a3a");
  box(g, -28, -103, 55, 2, 1, "#688ca67a");
  ellipse(g, -42, -89, 7, 11, "#738e9f");
  ellipse(g, 42, -89, 6, 10, "#738e9f");

  const surprise = ease(progress(time, 5.4, 5.7)) - ease(progress(time, 7.08, 7.3));
  const blink = [1, 4.67, 8.96].some((when) => Math.abs(time - when) < .07);
  const glance = 5 * (ease(progress(time, 1.15, 1.5)) - ease(progress(time, 6.5, 7.15)));
  for (const eye of [-15, 15]) {
    ellipse(g, eye - glance, -91, 4 + surprise, blink ? 1 : 5 + surprise * 2, "#d3f2f5");
  }
  if (surprise > .35) ellipse(g, -glance, -82, 3, 4, amber);
  else {
    g.beginPath();
    g.arc(-glance, -85, 5, .24, Math.PI - .24);
    g.strokeStyle = amber;
    g.lineWidth = 1.8;
    g.stroke();
  }
  if (!outfit?.hidesAntenna) {
    line(g, "#91a8b0", 3.5, [9, -114, 15 + antenna, -131]);
    ellipse(g, 15 + antenna, -132, 5.5, 5.5, amber);
  }
  if (outfit) {
    outfit.wear(g, motion);
    if (outfit.hold) {
      g.save();
      g.translate(waveX, waveY);
      g.rotate(.42 - .2 * wave);
      outfit.hold(g, motion);
      g.restore();
      ellipse(g, waveX, waveY, 7, 8, amber);
    }
  }
  g.restore();
}

export function createMoonScene(canvas: HTMLCanvasElement) {
  const g = canvas.getContext("2d");
  const plate = document.createElement("canvas");
  const background = plate.getContext("2d");
  if (!g || !background) return;

  return (elapsed: number, outfit?: RobotOutfit) => {
    const time = elapsed % cycle;
    if (plate.width !== canvas.width || plate.height !== canvas.height) {
      plate.width = canvas.width;
      plate.height = canvas.height;
      background.scale(plate.width / sceneWidth, plate.height / sceneHeight);
      drawSky(background);
    }
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.drawImage(plate, 0, 0);
    g.setTransform(canvas.width / sceneWidth, 0, 0, canvas.height / sceneHeight, 0, 0);

    const starVisible = time > .4 && time < 7.65;
    const starPosX = sample(time, starX, (t) => t);
    const starPosY = sample(time, starY) + Math.sin(time * 7) * 2 * ease(progress(time, 2.7, 3.3));
    const falling = time < 2.12;
    const trail = falling
      ? 1 - ease(progress(time, 1.89, 2.12))
      : ease(progress(time, 6.55, 6.8)) * (1 - ease(progress(time, 7, 7.35)));
    if (starVisible && trail > .02) {
      const tailX = starPosX - 106 * trail;
      const tailY = starPosY + (falling ? -88 : 67) * trail;
      const tail = g.createLinearGradient(starPosX, starPosY, tailX, tailY);
      tail.addColorStop(0, "#ffd9aa93");
      tail.addColorStop(1, "#ffd9aa00");
      g.lineCap = "round";
      line(g, tail, 2.5 * trail, [starPosX, starPosY, tailX, tailY]);
    }
    drawRover(g, time, outfit);
    if (starVisible) {
      const size = 12.5 * (1 - .94 * ease(progress(time, 6.55, 7.35)));
      drawStar(g, starPosX, starPosY, size, time * .85);
    }
    const release = progress(time, 7.35, 8.1);
    if (release > 0 && release < 1) {
      for (let i = 0; i < 6; i++) {
        const angle = i * Math.PI / 3;
        g.globalAlpha = 1 - release;
        ellipse(g, 474 + Math.cos(angle) * release * 27, 68 + Math.sin(angle) * release * 27, 2, 2, "#ffe2ad");
      }
      g.globalAlpha = 1;
    }
  };
}
