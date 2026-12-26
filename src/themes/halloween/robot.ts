import { at, fill, stroke, type RobotOutfit } from "../../seasonal/robot";

export const robot: RobotOutfit = {
  hidesAntenna: true,
  behind(g, { sway }) {
    // Cape
    fill(g, "#6d3fa8", `M-24-66H24L${46 + sway}-10L${32 + sway}-16L${18 + sway}-8L${sway}-15L${-18 + sway}-8L${-32 + sway}-16L${-46 + sway}-10Z`);
  },
  wear(g, { sway }) {
    // Witch hat with a bent tip
    fill(g, "#55367f", `M-29-114C-20-130-15-146-8-160L${20 + sway}-168C10-158 16-146 29-114Z`);
    fill(g, "#f07f1f", "M-29-114L-24-125C-10-120 12-120 25-125L29-114Z");
    stroke(g, "#ffd45c", 2.5, "M-5-123H5V-114H-5Z");
    fill(g, "#432a66", "M-58-112C-40-119 40-119 58-112C40-103-40-103-58-112Z");
    // Cape collar and clasp
    fill(g, "#8a55c9", "M-29-68L-5-60L-12-50C-22-52-29-58-29-68ZM29-68L5-60L12-50C22-52 29-58 29-68Z");
    fill(g, "#f07f1f", "M-5-59A5 5 0 1 0 5-59A5 5 0 1 0-5-59");
  },
  hold(g, { time }) {
    // Pumpkin bucket for sweets
    at(g, 0, 0, -0.4 + Math.sin(time * 2.6) * 0.1, () => {
      stroke(g, "#d9d2e6", 2, "M-13 20C-13-5 13-5 13 20");
      fill(g, "#f07f1f", "M-13 14C-22 16-21 40-11 42H11C21 40 22 16 13 14Z");
      stroke(g, "#c55f0c", 1.4, "M-5 15C-9 22-9 35-5 41M5 15C9 22 9 35 5 41");
      fill(g, "#ffe07a", "M-11 25L-7 19L-3 25ZM11 25L7 19L3 25ZM-11 29C-4 32 4 32 11 29C8 38-8 38-11 29Z");
    });
  },
};
