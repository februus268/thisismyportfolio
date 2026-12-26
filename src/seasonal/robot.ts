type Brush = CanvasRenderingContext2D;

/** Moving values an outfit can follow. `sway` runs from about -8 to 8 as the robot moves. */
export type RobotMotion = { time: number; sway: number };

/**
 * What the robot in the intro scene wears and holds. `behind` and `wear` use the robot's own
 * coordinates: x = 0 is its middle, y = 0 the ground, its head spans -43..43 by -115..-63 and its
 * body -27..27 by -65..-23. `hold` starts at the waving hand, with y pointing up along the item.
 */
export type RobotOutfit = {
  hidesAntenna?: boolean;
  behind?: (g: Brush, motion: RobotMotion) => void;
  wear: (g: Brush, motion: RobotMotion) => void;
  hold?: (g: Brush, motion: RobotMotion) => void;
};

/** Fills an SVG path. */
export function fill(g: Brush, color: string, path: string) {
  g.fillStyle = color;
  g.fill(new Path2D(path));
}

/** Strokes an SVG path. */
export function stroke(g: Brush, color: string, width: number, path: string) {
  g.strokeStyle = color;
  g.lineWidth = width;
  g.stroke(new Path2D(path));
}

export function dot(g: Brush, color: string, x: number, y: number, r: number) {
  g.fillStyle = color;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
}

/** Five-pointed star, centred on x,y with radius r. */
export function star(g: Brush, color: string, x: number, y: number, r: number) {
  g.fillStyle = color;
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const reach = i % 2 ? r * 0.382 : r;
    g.lineTo(x + Math.cos(angle) * reach, y + Math.sin(angle) * reach);
  }
  g.fill();
}

/** Draws with the origin moved to x,y and turned by `angle` radians. */
export function at(g: Brush, x: number, y: number, angle: number, draw: () => void) {
  g.save();
  g.translate(x, y);
  g.rotate(angle);
  draw();
  g.restore();
}
