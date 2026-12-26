import { fill, star, stroke, type RobotOutfit } from "../../seasonal/robot";

const red = "#da251d";
const gold = "#ffde2e";

export const robot: RobotOutfit = {
  hidesAntenna: true,
  wear(g) {
    // T-shirt with the gold star
    g.fillStyle = red;
    g.beginPath();
    g.roundRect(-28, -65, 56, 43, 11);
    g.fill();
    star(g, gold, 0, -42, 14);
    // Nón lá, the conical palm-leaf hat
    fill(g, "#c9a468", "M-60-107C-30-99 30-99 60-107L56-110H-56Z");
    fill(g, "#f0dcae", "M0-156C16-138 40-120 60-107C30-102-30-102-60-107C-40-120-16-138 0-156Z");
    stroke(g, "#cfae74", 1.3, "M-9-146C-3-144 3-144 9-146M-21-135C-8-131 8-131 21-135M-34-124C-14-119 14-119 34-124M-48-114C-20-108 20-108 48-114");
  },
  hold(g, { time }) {
    // Hand flag: 2:3, with the star's radius a fifth of the width
    stroke(g, "#d8c08a", 3, "M0 14V-58");
    const sag = Math.sin(time * 5) * 1.6;
    fill(g, red, `M1-57C13${-57 - sag} 25${-57 + sag} 37-57V-33C25${-33 + sag} 13${-33 - sag} 1-33Z`);
    star(g, gold, 19, -45, 7.2);
  },
};
