import { at, fill, stroke, type RobotOutfit } from "../../seasonal/robot";

const heart = "M0 9C-13 0-10-8-5-8C-2-8 0-6 0-4C0-6 2-8 5-8C10-8 13 0 0 9Z";

export const robot: RobotOutfit = {
  hidesAntenna: true,
  wear(g, { time, sway }) {
    // Headband with two hearts on springs
    stroke(g, "#d92f55", 5, "M-38-112C-26-122 26-122 38-112");
    for (const side of [-1, 1]) {
      const tip = side * 25 + sway;
      stroke(g, "#ffa9c0", 2.5, `M${side * 20}-118L${tip}-136`);
      at(g, tip, -145, side * 0.2, () => {
        g.scale(1.45, 1.45);
        fill(g, "#f0668f", heart);
      });
    }
    // Blushing cheeks
    fill(g, "#ff8fab90", "M-29-82A5 3 0 1 0-19-82A5 3 0 1 0-29-82M19-82A5 3 0 1 0 29-82A5 3 0 1 0 19-82");
    // A heart that beats
    at(g, 0, -43, 0, () => {
      const beat = 1.65 + Math.max(0, Math.sin(time * 5)) ** 4 * 0.25;
      g.scale(beat, beat);
      fill(g, "#d92f55", heart);
    });
  },
  hold(g) {
    // Rose
    stroke(g, "#5fa869", 3, "M0 16V-34");
    fill(g, "#5fa869", "M0-12C6-22 14-22 18-24C17-14 9-8 0-9Z");
    fill(g, "#d92f55", "M-13-46C-13-55-6-58 0-58S13-55 13-46C13-36 6-31 0-31S-13-36-13-46Z");
    stroke(g, "#96163a", 1.6, "M-3-45C-2-49 5-48 4-43C3-38-6-38-7-44C-8-51 2-54 8-49M-12-44C-8-36-2-34 2-36");
  },
};
