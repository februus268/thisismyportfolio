import { at, dot, fill, stroke, type RobotOutfit } from "../../seasonal/robot";

const gold = "#f6c445";

export const robot: RobotOutfit = {
  hidesAntenna: true,
  wear(g) {
    // Khăn đóng, the ring turban worn with an áo dài.
    fill(g, "#8f1a20", "M-34-118C-30-136 30-136 34-118Z");
    for (const [y, width, color] of [[-132, 58, "#c4262e"], [-125, 70, "#d9333a"], [-118, 82, "#c4262e"]] as const) {
      g.fillStyle = color;
      g.beginPath();
      g.roundRect(-width / 2, y, width, 10, 5);
      g.fill();
      stroke(g, gold, 1.2, `M${-width / 2 + 5} ${y + 9.4}H${width / 2 - 5}`);
    }
    // Apricot blossom
    at(g, 24, -124, 0.2, () => {
      for (let i = 0; i < 5; i++) at(g, 0, 0, (i * Math.PI * 2) / 5, () => dot(g, "#ffd84f", 0, -7, 5.2));
      dot(g, "#d9742b", 0, 0, 3.2);
    });
    // Áo dài: buttoned flap and gold trim
    fill(g, "#c4262e", "M-27-60C-27-64-24-65-18-65H18C24-65 27-64 27-60V-24C31-20 32-16 33-12H-33C-32-16-31-20-27-24Z");
    fill(g, "#a81d25", "M-13-68H13V-60H-13Z");
    stroke(g, gold, 1.8, "M0-60C2-50 14-50 25-48M-32-14H32");
    for (const [x, y] of [[1, -56], [10, -50], [21, -48]]) dot(g, gold, x, y, 2.2);
    stroke(g, gold, 1.6, "M-13-36A8 8 0 1 0 3-36A8 8 0 1 0-13-36M-7.5-38.5H-2.5V-33.5H-7.5Z");
  },
  hold(g) {
    // Lucky money envelope
    g.fillStyle = "#d9333a";
    g.beginPath();
    g.roundRect(-11, -36, 24, 36, 2.5);
    g.fill();
    stroke(g, gold, 1.6, "M-11-28L1-20L13-28M-8-4H10");
    dot(g, gold, 1, -18, 4.5);
  },
};
