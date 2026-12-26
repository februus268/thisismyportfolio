import Decoration, { activeTheme } from "../seasonal/Decoration";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { RobotOutfit } from "../seasonal/robot";
import { createMoonScene, sceneWidth, sceneHeight, stillTime } from "./moonRoverScene";

export default function MoonRover() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const playback = useRef<(paused: boolean) => void>(() => {});
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const frame = canvas.current;
    if (!frame) return;
    const drawScene = createMoonScene(frame);
    if (!drawScene) return;
    let outfit: RobotOutfit | undefined;
    let mounted = true;
    const draw = (time: number) => drawScene(time, outfit);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let userPaused = false;
    let elapsed = 0;
    let startedAt: number | null = null;
    let animation = 0;
    let lastPaint = -Infinity;

    function sceneTime(now: number) {
      return reducedMotion.matches ? stillTime : (elapsed + (startedAt === null ? 0 : now - startedAt)) / 1000;
    }

    function paint(now: number) {
      animation = requestAnimationFrame(paint);
      if (now - lastPaint < 30) return;
      draw(sceneTime(now));
      lastPaint = now;
    }

    function sync() {
      const now = performance.now();
      const playing = !userPaused && !reducedMotion.matches && !document.hidden;
      if (playing && startedAt === null) startedAt = now;
      if (!playing && startedAt !== null) {
        elapsed += now - startedAt;
        startedAt = null;
      }
      cancelAnimationFrame(animation);
      if (!inView) return;
      draw(sceneTime(now));
      lastPaint = now;
      if (playing) animation = requestAnimationFrame(paint);
    }

    function resize() {
      if (!frame) return;
      const width = Math.max(1, Math.round(frame.clientWidth * Math.min(window.devicePixelRatio || 1, 2)));
      frame.width = width;
      frame.height = Math.round(width * sceneHeight / sceneWidth);
      draw(sceneTime(performance.now()));
    }

    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    const dimensions = new ResizeObserver(resize);
    visibility.observe(frame);
    dimensions.observe(frame);
    reducedMotion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    playback.current = (isPaused) => {
      userPaused = isPaused;
      sync();
    };
    resize();
    sync();
    setReady(true);
    void activeTheme.then((theme) => {
      if (!mounted || !theme.robot) return;
      outfit = theme.robot;
      draw(sceneTime(performance.now()));
    });

    return () => {
      mounted = false;
      cancelAnimationFrame(animation);
      visibility.disconnect();
      dimensions.disconnect();
      reducedMotion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div className="moon-rover" data-enter-media data-visual>
      <canvas
        ref={canvas}
        width={sceneWidth}
        height={sceneHeight}
        role="img"
        aria-label="A little robot catches a falling star and gets lifted off the moon before waving it goodbye."
      />
      <Decoration slot="Sky" />
      {ready && (
        <button
          className="moon-rover-control"
          type="button"
          aria-label={paused ? "Play animation" : "Pause animation"}
          title={paused ? "Play animation" : "Pause animation"}
          onClick={() => {
            playback.current(!paused);
            setPaused(!paused);
          }}
        >
          {paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
