import { at, dot, fill, star, stroke, type RobotOutfit } from "../../seasonal/robot";

export const robot: RobotOutfit = {
  hidesAntenna: true,
  wear(g, { sway }) {
    // Jade rabbit ears
    for (const side of [-1, 1]) {
      at(g, side * 19, -112, side * 0.16 + sway * 0.015, () => {
        fill(g, "#fffaf0", "M-10 2C-14-22-10-50 0-52C10-50 14-22 10 2Z");
        fill(g, "#ffb9b9", "M-5 0C-7-18-5-40 0-42C5-40 7-18 5 0Z");
      });
    }
    stroke(g, "#d93a2b", 5, "M-38-112C-26-119 26-119 38-112");
    // Whiskers and a full moon on its chest
    stroke(g, "#d3f2f5a0", 1.2, "M-22-83L-31-85M-22-80L-31-79M22-83L31-85M22-80L31-79");
    dot(g, "#ffe9a6", 0, -43, 14);
    dot(g, "#f3cf7c", -5, -47, 3);
    dot(g, "#f3cf7c", 5, -39, 4);
  },
  hold(g, { time }) {
    // Star lantern hanging from a stick
    stroke(g, "#b98f5c", 3.5, "M-3 9L16-44");
    at(g, 16, -44, -0.3 + Math.sin(time * 2.4) * 0.12, () => {
      stroke(g, "#e8c98a", 1.2, "M0 0V14");
      const glow = g.createRadialGradient(0, 31, 4, 0, 31, 34);
      glow.addColorStop(0, "#ffb84a90");
      glow.addColorStop(1, "#ffb84a00");
      g.fillStyle = glow;
      g.fillRect(-34, -3, 68, 68);
      star(g, "#e8432f", 0, 31, 17);
      stroke(g, "#f7c04a", 2.4, "M-17 31A17 17 0 1 0 17 31A17 17 0 1 0-17 31");
      stroke(g, "#e8432f", 2, "M-8 47V57M0 49V60M8 47V57");
      dot(g, "#ffe08a", 0, 31, 3.5);
    });
  },
};
