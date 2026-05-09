// Confidence display variants — shared across screens. Driven by Tweaks.

function ConfidenceDisplay({ match, style, large }) {
  const s = style || "stacked";
  if (s === "percent") return <ConfidencePercent score={match.score} large={large} />;
  if (s === "tier")    return <ConfidenceTier tier={match.tier} score={match.score} />;
  if (s === "stacked") return <ConfidenceStacked dims={match.dims} />;
  if (s === "narrative") return <ConfidenceNarrative narrative={match.narrative} />;
  return null;
}

function ConfidencePercent({ score, large }) {
  const v = Math.round(score * 100);
  return (
    <div className={"conf-pct" + (large ? " large" : "")}>
      <span className="num">{v}</span>
      <span className="pct">%</span>
    </div>
  );
}

function ConfidenceTier({ tier, score }) {
  const map = { strong: { n: 3, label: "Strong" }, partial: { n: 2, label: "Partial" }, weak: { n: 1, label: "Weak" } };
  const m = map[tier] || map.partial;
  return (
    <div className={"conf-tier " + tier}>
      <span className="pip">
        {[1,2,3].map(i => <i key={i} className={i <= m.n ? "on" : ""} />)}
      </span>
      <span>{m.label}</span>
      {typeof score === "number" && (
        <span style={{ color: "var(--muted-2)", letterSpacing: "0.04em", fontWeight: 400, marginLeft: 4 }}>
          · {Math.round(score * 100)}
        </span>
      )}
    </div>
  );
}

function ConfidenceStacked({ dims }) {
  const labels = { learning: "LO", content: "Content", hours: "Hours", assessment: "Assess" };
  return (
    <div className="conf-stacked">
      {Object.keys(labels).map(k => (
        <div className="row" key={k}>
          <span className="label">{labels[k]}</span>
          <div className="bar"><i style={{ width: dims[k] + "%" }} /></div>
          <span className="val">{dims[k]}</span>
        </div>
      ))}
    </div>
  );
}

function ConfidenceNarrative({ narrative }) {
  return <div className="conf-narrative">"{narrative}"</div>;
}

Object.assign(window, { ConfidenceDisplay, ConfidencePercent, ConfidenceTier, ConfidenceStacked, ConfidenceNarrative });
