import { useEffect, useRef, useState } from "react";
import { Radio, RefreshCcw, RotateCcw, RotateCw } from "lucide-react";

const directions = ["north", "northeast", "east", "southeast", "south", "southwest", "west", "northwest"];
const routes = [[2, 5, 1], [6, 3, 7], [1, 4, 6]];
const stepAngle = 360 / directions.length;

function orbitSlot(turns: number) {
  return ((turns % directions.length) + directions.length) % directions.length;
}

export default function OrbitRelay() {
  const [round, setRound] = useState({ turns: 0, linked: 0, routeIndex: 0 });
  const { turns, linked, routeIndex } = round;
  const route = routes[routeIndex];
  const complete = linked === route.length;
  const target = route[linked];
  const rightControl = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (complete) rightControl.current?.focus({ preventScroll: true });
  }, [complete]);

  function rotate(step: number) {
    setRound((current) => {
      const currentRoute = routes[current.routeIndex];
      if (current.linked === currentRoute.length) return current;
      const nextTurns = current.turns + step;
      const matched = orbitSlot(nextTurns) === currentRoute[current.linked];
      return { ...current, turns: nextTurns, linked: current.linked + Number(matched) };
    });
  }

  function restart() {
    setRound((current) => ({
      turns: Math.round(current.turns / directions.length) * directions.length,
      linked: 0,
      routeIndex: (current.routeIndex + 1) % routes.length,
    }));
  }

  return (
    <section className="orbit-relay" data-enter-media data-visual aria-labelledby="orbit-relay-title">
      <div className="relay-heading">
        <div>
          <h2 id="orbit-relay-title">Orbit Relay</h2>
          <p id="orbit-relay-hint">Rotate the satellite to link three beacons.</p>
        </div>
        <button className="relay-button relay-restart" type="button" onClick={restart} aria-label="Restart Orbit Relay" title="Restart round">
          <RefreshCcw size={17} aria-hidden="true" />
        </button>
      </div>

      <div className="relay-stage" aria-hidden="true">
        <div className="relay-track">
          {directions.map((direction, index) => (
            <span
              className="relay-beacon"
              data-state={index === target ? "target" : route.slice(0, linked).includes(index) ? "linked" : undefined}
              style={{ rotate: `${index * stepAngle}deg` }}
              key={direction}
            />
          ))}
          <div className="relay-satellite" style={{ rotate: `${turns * stepAngle}deg` }} />
          <div className="relay-core" key={linked} data-linked={linked > 0}>
            <Radio size={25} />
          </div>
        </div>
        <div className="relay-legend">
          <span><i className="relay-key" /> Satellite</span>
          <span><i className="relay-key relay-key--target" /> Beacon</span>
        </div>
      </div>

      <div className="relay-console">
        <p className="relay-score">
          <span>{complete ? "Relay complete" : "Signals linked"}</span>
          <strong>{linked} / {route.length}</strong>
        </p>
        <div
          className="relay-controls"
          role="group"
          aria-label="Satellite controls"
          aria-describedby="orbit-relay-hint"
          onKeyDown={(event) => {
            if (complete || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
            event.preventDefault();
            rotate(event.key === "ArrowLeft" ? -1 : 1);
          }}
        >
          <button className="relay-button" type="button" hidden={complete} onClick={() => rotate(-1)} aria-label="Rotate left" title="Rotate left">
            <RotateCcw size={19} aria-hidden="true" />
          </button>
          <button
            className="relay-button"
            type="button"
            ref={rightControl}
            onClick={complete ? restart : () => rotate(1)}
            aria-label={complete ? undefined : "Rotate right"}
            title={complete ? undefined : "Rotate right"}
          >
            {complete ? "Play again" : <RotateCw size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <p className="sr-only" role="status">
        {complete
          ? "All three signals linked. Relay complete."
          : `${linked} of ${route.length} signals linked. Satellite: ${directions[orbitSlot(turns)]}. Beacon: ${directions[target]}.`}
      </p>
    </section>
  );
}
