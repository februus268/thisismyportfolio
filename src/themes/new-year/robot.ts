import { at, dot, fill, stroke, type RobotOutfit } from "../../seasonal/robot";

export const robot: RobotOutfit = {
  hidesAntenna: true,
  wear(g, { sway }) {
    // Party hat
    at(g, 0, -114, -0.1, () => {
      const cone = "M-25 0L0-48L25 0C12 5-12 5-25 0Z";
      fill(g, "#4a7de0", cone);
      g.save();
      g.clip(new Path2D(cone));
      stroke(g, "#f3b83a", 7, "M-30-8L22-30M-24 10L34-14M-14-26L12-42");
      g.restore();
      for (let i = 0; i < 7; i++) {
        const angle = (i * Math.PI * 2) / 7 + sway * 0.05;
        stroke(g, i % 2 ? "#f0668f" : "#ffd98a", 3, `M0-49L${Math.cos(angle) * 9} ${-49 + Math.sin(angle) * 9}`);
      }
    });
    // Bow tie
    fill(g, "#f0668f", "M0-58L-17-67V-48ZM0-58L17-67V-48Z");
    dot(g, "#d94873", 0, -58, 4);
  },
  hold(g, { time }) {
    // Sparkler
    stroke(g, "#a9b4bd", 2.5, "M0 10V-40");
    const glow = g.createRadialGradient(0, -42, 0, 0, -42, 26);
    glow.addColorStop(0, "#ffd98ab0");
    glow.addColorStop(1, "#ffd98a00");
    g.fillStyle = glow;
    g.fillRect(-26, -68, 52, 52);
    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI) / 6 + time;
      const reach = 13 + Math.sin(time * 9 + i * 2.4) * 6;
      stroke(g, i % 3 ? "#ffe2a0" : "#fff", 1.5, `M${Math.cos(angle) * 4} ${-42 + Math.sin(angle) * 4}L${Math.cos(angle) * reach} ${-42 + Math.sin(angle) * reach}`);
    }
    dot(g, "#fff", 0, -42, 3);
  },
};
