export function MatchScore({ score, label = "Match score" }: { score: number; label?: string }) {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));

  return (
    <div className="score-wrap" aria-label={`${label}: ${clamped}%`}>
      <div
        className="score-ring"
        style={{
          background: `conic-gradient(var(--green-600) ${clamped * 3.6}deg, var(--line) 0deg)`
        }}
      >
        <span>{clamped}</span>
      </div>
      <div>
        <p className="eyebrow">{label}</p>
        <strong>{clamped >= 80 ? "Strong candidate" : clamped >= 65 ? "Needs review" : "High risk"}</strong>
      </div>
    </div>
  );
}
