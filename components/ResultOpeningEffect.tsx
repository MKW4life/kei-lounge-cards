import type { CSSProperties } from "react";

export type ResultEffectStyle =
  | "DEFAULT"
  | "THROTTLE"
  | "SKY"
  | "REINCARNATION"
  | "STARSTRUCK"
  | "NEONRUSH"
  | "SHOCKWAVE"
  | "CARDS";


export default function ResultOpeningEffect({kind, style, delta, rateStyle}: {
  kind: "win" | "loss";
  style: ResultEffectStyle;
  delta: string;
  rateStyle: "SPLIT" | "TICKER" | "OFF";
}) {
  const up = kind === "win";
  const title = <div className="ride-title"><span>{up ? "▲" : "▼"}</span>RATE {up ? "UP" : "DOWN"}</div>;
  const theme = style === "SKY" ? "NEONRUSH" : style === "REINCARNATION" ? "SHOCKWAVE" : style;
  return <>
    {theme === "THROTTLE" ? (
      <div className={"result-opening-fx result-opening-throttle " + (up ? "is-win" : "is-loss")} aria-hidden="true">
          <div className="speed-fx-scrim" />
          {title}
          <div className="tachometer" aria-hidden="true">
            <div className="tachometer-dial" />
            <div className="tachometer-needle" />
            <div className="tachometer-hub" />
          </div>
          <div className="speed-fx-lines">
            {Array.from({ length: 12 }, (_, index) => (
              <span
                key={index}
                style={{
                  "--line-y": `${8 + index * 7.6}%`,
                  "--line-delay": `${(index % 5) * 0.043}s`,
                  "--line-width": `${31 + (index % 4) * 13}%`,
                } as CSSProperties}
              />
            ))}
          </div>

      </div>
    ) : (
      <div className={"ride ride-" + theme} data-direction={kind} aria-hidden="true">
        <div className="ride-track" />
        {Array.from({length:theme === "SHOCKWAVE" ? 3 : 10}, (_,i) =>
          <i key={i} style={{"--i":i, "--y":(i * 37 % 79) + 6 + "%", "--tilt":(i%5-2)*13+"deg"} as CSSProperties}>
            {theme === "CARDS" ? ["A♠","K♥","Q♣","J♦"][i%4] : theme === "STARSTRUCK" ? "✦" : ""}
          </i>)}
        {title}
      </div>
    )}
    {rateStyle !== "OFF" && <div aria-hidden="true" className={"ride-delta ride-" + rateStyle} data-direction={kind}>
      <strong>{delta}</strong>
    </div>}
  </>;
}
