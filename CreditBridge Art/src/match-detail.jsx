// Match detail — side-by-side comparison + evidence + actions.

function MatchDetail({ activeMatch, activeSubject, setRoute, tweaks, decisions, setDecision }) {
  const data = window.CB_DATA;
  const home = data.HOME_SUBJECTS.find(s => s.id === activeSubject) || data.HOME_SUBJECTS[0];
  const allMatches = data.MATCHES[home.id] || [];
  const match = allMatches.find(m => m.id === activeMatch) || allMatches[0];
  if (!match) return null;
  const inst = data.INSTITUTIONS[match.hostInst];
  const status = decisions[match.id] || match.status;

  return (
    <div className="page-enter">
      <div className="row" style={{ gap: 12, marginBottom: 18, fontSize: 12 }}>
        <button className="mono" style={{color:"var(--muted)"}} onClick={() => setRoute("search")} style={{ letterSpacing: "0.04em" }}>
          ← back to results
        </button>
        <span className="muted">/</span>
        <span className="mono" style={{color:"var(--muted)"}} style={{ letterSpacing: "0.04em" }}>{home.code} · {match.host.code}</span>
      </div>

      <div className="between" style={{ alignItems: "flex-end", marginBottom: 24 }}>
        <div>
          <Eyebrow>Match detail · ranked candidate</Eyebrow>
          <h2  style={{ marginTop: 8, fontSize: 36 }}>
            {home.title} <span className="muted" style={{ fontWeight: 300 }}>↔</span> {match.host.title}
          </h2>
          <div style={{ marginTop: 8 }} className="row gap-12">
            <Chip status={status} />
            <span className="mono" style={{ fontSize: 11, color: "var(--muted)", letterSpacing: "0.04em" }}>
              UTS {home.code} ⇋ {inst.code} {match.host.code}
            </span>
          </div>
        </div>
        <Button onClick={() => setRoute("pack")}>Open Approval Pack →</Button>
      </div>

      <div className="detail-grid">
        <div className="col" style={{ gap: 24 }}>
          {/* Confidence overview — all four variants visible at this fidelity */}
          <div className="card">
            <div className="between" style={{ marginBottom: 16 }}>
              <Eyebrow>AI confidence</Eyebrow>
              <span className="mono" style={{ fontSize: 11, color: "var(--muted-2)" }}>
                style: {tweaks.confidenceStyle} · change in Tweaks
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 32, alignItems: "center" }}>
              <div>
                <ConfidenceDisplay match={match} style={tweaks.confidenceStyle} large />
                <div style={{ marginTop: 12 }}>
                  {tweaks.confidenceStyle !== "tier" && <ConfidenceTier tier={match.tier} />}
                </div>
              </div>
              <div>
                <div  style={{ fontSize: 18, fontStyle: "italic", lineHeight: 1.4, color: "var(--ink-2)" }}>
                  "{match.narrative}"
                </div>
                {tweaks.confidenceStyle !== "stacked" && (
                  <div style={{ marginTop: 16 }}>
                    <ConfidenceStacked dims={match.dims} />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Side-by-side compare */}
          <div className="compare">
            <div className="col">
              <div className="col-header">
                <span className="uni">Home · UTS · Sydney</span>
                <span className="code">{home.code}</span>
                <h3 >{home.title}</h3>
                <div className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                  {home.contactHours}h · {home.creditPoints} CP · {home.level}
                </div>
              </div>
              <Eyebrow>Learning outcomes</Eyebrow>
              <ul className="lo-list" style={{ marginTop: 10 }}>
                {home.los.map((lo, i) => {
                  const status = i < (match.dims.learning >= 90 ? 5 : match.dims.learning >= 75 ? 4 : 3) ? "match"
                    : i < home.los.length - 1 ? "weak" : "miss";
                  return (
                    <li key={i} className={status}>
                      <span className="num">{String(i+1).padStart(2,"0")}</span>
                      <span>{lo}</span>
                    </li>
                  );
                })}
              </ul>
              <hr className="rule" />
              <Eyebrow>Assessment</Eyebrow>
              <div className="col" style={{ gap: 6, marginTop: 8, fontSize: 13 }}>
                {home.assessment.map((a, i) => (
                  <div key={i} className="between">
                    <span>{a.kind}</span>
                    <span className="mono" style={{color:"var(--muted)"}}>{a.weight}%</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="between"><span style={{ writingMode: "vertical-rl", letterSpacing: "0.2em", fontSize: 9 }}>VS</span></div>
            <div className="col">
              <div className="col-header">
                <span className="uni">Host · {inst.name} · {inst.city}</span>
                <span className="code">{match.host.code}</span>
                <h3 >{match.host.title}</h3>
                <div className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                  {match.host.contactHours}h · {match.host.creditPoints} MC
                </div>
              </div>
              <Eyebrow>Learning outcomes</Eyebrow>
              <ul className="lo-list" style={{ marginTop: 10 }}>
                {match.host.los.map((lo, i) => (
                  <li key={i} className="match">
                    <span className="num">{String(i+1).padStart(2,"0")}</span>
                    <span>{lo}</span>
                  </li>
                ))}
              </ul>
              <hr className="rule" />
              <Eyebrow>Assessment</Eyebrow>
              <div className="col" style={{ gap: 6, marginTop: 8, fontSize: 13 }}>
                {match.host.assessment.map((a, i) => (
                  <div key={i} className="between">
                    <span>{a.kind}</span>
                    <span className="mono" style={{color:"var(--muted)"}}>{a.weight}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Strengths / risks / missing */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            <EvidenceCol title="Strengths"  items={match.strengths} marker="●" color="var(--success)" />
            <EvidenceCol title="Risks"      items={match.risks}     marker="◐" color="var(--warn)" />
            <EvidenceCol title="Missing"    items={match.missing.length ? match.missing : ["No gaps identified"]} marker="○" color="var(--danger)" />
          </div>
        </div>

        <aside className="col" style={{ gap: 16, position: "sticky", top: 80 }}>
          <div className="card">
            <Eyebrow>Decision</Eyebrow>
            <div style={{ marginTop: 10, marginBottom: 14 }}>
              <Chip status={status} />
            </div>
            <div className="col" style={{ gap: 8 }}>
              <Button onClick={() => setDecision(match.id, "approved")}>Approve match</Button>
              <Button variant="ghost" onClick={() => setDecision(match.id, "needs-review")}>Mark needs review</Button>
              <Button variant="ghost" onClick={() => setDecision(match.id, "rejected")}>Reject</Button>
            </div>
            <hr className="rule" />
            <Eyebrow>Audit</Eyebrow>
            <div className="col" style={{ gap: 4, marginTop: 8, fontSize: 12, color: "var(--muted)" }}>
              <div className="between"><span>Generated</span><span className="mono">22 Apr 2026</span></div>
              <div className="between"><span>Model</span><span className="mono">cb-extract-2.4</span></div>
              <div className="between"><span>Source pages</span><span className="mono">12</span></div>
              <div className="between"><span>Reviewer</span><span className="mono">M. Tran</span></div>
            </div>
          </div>

          <div className="evidence-card card">
            <h5>Source evidence</h5>
            <div className="item">
              <div>"…compute eigenvalues, eigenvectors and <b>diagonalise matrices</b>…"</div>
              <div className="src">{inst.code} {match.host.code} · §Learning Outcomes · LO 4</div>
            </div>
            <div className="item">
              <div>"Tutorials & quizzes 20%, Midterm 30%, Final 50%"</div>
              <div className="src">{inst.code} {match.host.code} · §Assessment</div>
            </div>
            <div className="item">
              <div>"Total: {match.host.contactHours} contact hours over 13 weeks"</div>
              <div className="src">{inst.code} {match.host.code} · §Contact Hours</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function EvidenceCol({ title, items, marker, color }) {
  return (
    <div className="card" style={{ padding: 18 }}>
      <Eyebrow>{title}</Eyebrow>
      <ul style={{ listStyle: "none", padding: 0, margin: "12px 0 0", display: "flex", flexDirection: "column", gap: 10 }}>
        {items.map((s, i) => (
          <li key={i} style={{ display: "grid", gridTemplateColumns: "16px 1fr", gap: 8, fontSize: 13, lineHeight: 1.45 }}>
            <span style={{ color, fontFamily: "var(--mono)", fontSize: 12 }}>{marker}</span>
            <span>{s}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

window.MatchDetail = MatchDetail;
