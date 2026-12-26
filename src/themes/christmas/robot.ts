import { at, dot, fill, stroke, type RobotOutfit } from "../../seasonal/robot";

export const robot: RobotOutfit = {
  hidesAntenna: true,
  wear(g, { sway }) {
    // Hat: the tip folds over and swings with the robot.
    fill(g, "#d42f36", "M-36-116C-32-142-14-160 8-160C28-158 38-140 38-116Z");
    at(g, 14, -156, sway * 0.03, () => {
      fill(g, "#b3232d", "M-14-3C6-10 34 0 40 26L30 30C26 14 12 8 0 10Z");
      dot(g, "#fff", 36, 31, 8);
    });
    g.fillStyle = "#fff";
    g.beginPath();
    g.roundRect(-44, -123, 88, 15, 7.5);
    g.fill();
    // Scarf
    at(g, -14, -58, sway * 0.02, () => {
      fill(g, "#b3232d", "M-7 0H7L9 30H-7Z");
      stroke(g, "#fff", 3, "M-5 21H6");
    });
    g.fillStyle = "#d42f36";
    g.beginPath();
    g.roundRect(-31, -67, 62, 12, 6);
    g.fill();
    stroke(g, "#fff", 3, "M-6-65L-9-57M8-65L5-57M22-65L19-57");
  },
  hold(g) {
    const cane = "M0 14V-34C0-50 22-50 22-35";
    stroke(g, "#fff", 8, cane);
    g.save();
    g.lineCap = "butt";
    g.setLineDash([6, 6]);
    stroke(g, "#d42f36", 8, cane);
    g.restore();
  },
};
