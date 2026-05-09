// Approval Pack — committee-ready dossier. Two layout variants via Tweaks.

function ApprovalPack({ activeMatch, activeSubject, setRoute, tweaks }) {
  const data = window.CB_DATA;
  const home = data.HOME_SUBJECTS.find(s => s.id === activeSubject) || data.HOME_SUBJECTS[0];
  const allMatches = data.MATCHES[home.id] || [];
  const match = allMatches.find(m => m.id === activeMatch) || allMatches[0];
  if (!match) return null;

  const layout = tweaks.packLayout || "dossier";

  return (
    <div className="page-enter">
      <div className="row" style={{ gap: 12, marginBottom: 14, fontSize: 12 }}>
        <button className="mono" style={{color:"var(--muted)"}} onClick={() => setRoute("detail")} style={{ letterSpacing: "0.04em" }}>
          ← back to match
        </button>
      </div>

      <div className="between" style={{ marginBottom: 18, alignItems: "flex-end" }}>
        <div>
          <Eyebrow>Approval pack · committee copy</Eyebrow>
          <h2  style={{ marginTop: 8 }}>Decision dossier</h2>
        </div>
      </div>

      <div className="pack-grid">
        {layout === "dossier"
          ? <DossierLayout home={home} match={match} />
          : <SummaryLayout home={home} match={match} />}

        <aside className="pack-actions">
          <div className="group">
            <h5>Layout</h5>
            <div className="mono" style={{color:"var(--muted)"}} style={{ fontSize: 11 }}>
              {layout === "dossier" ? "Multi-page printable" : "Single-page summary"}
            </div>
            <div className="mono" style={{color:"var(--muted)"}} style={{ fontSize: 10.5, marginTop: 6 }}>
              switch in Tweaks panel
            </div>
          </div>
          <hr className="rule" style={{ margin: "8px 0" }} />
          <div className="group">
            <h5>Export</h5>
            <Button size="sm" onClick={() => window.print()}>Print / PDF</Button>
            <Button size="sm" variant="ghost">Export DOCX</Button>
            <Button size="sm" variant="ghost">Send to committee</Button>
          </div>
          <hr className="rule" style={{ margin: "8px 0" }} />
          <div className="group">
            <h5>Audit trail</h5>
            <div className="mono" style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.6 }}>
              <div>v3 · M. Tran · 06 May</div>
              <div>v2 · cb-extract-2.4 · 22 Apr</div>
              <div>v1 · A. Chen · 18 Apr</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function DossierHeader({ home, match }) {
  const inst = window.CB_DATA.INSTITUTIONS[match.hostInst];
  return (
    <div className="pack-head">
      <div>
        <div className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 6 }}>
          University of Technology Sydney · Credit Recognition Committee
        </div>
        <h1 >Subject Equivalence: <span style={{ fontStyle: "italic", color: "var(--primary)" }}>{home.title}</span></h1>
        <div className="doc-meta">
          <span>DOSSIER · CB-{match.id.toUpperCase()}</span>
          <span>ISSUED 06 MAY 2026</span>
          <span>STATUS: AWAITING SIGNATURE</span>
        </div>
      </div>
      <div className="seal">
        Pursuant to UTS Credit<br />Recognition Policy 4.2<br />— § exchange equivalences
      </div>
    </div>
  );
}

function DossierLayout({ home, match }) {
  const inst = window.CB_DATA.INSTITUTIONS[match.hostInst];
  return (
    <div className="pack-frame">
      <DossierHeader home={home} match={match} />

      <div className="pack-section">
        <div className="section-label">§1 Recommendation</div>
        <h3 >
          That UTS recognise <em>{match.host.title}</em> ({inst.code} {match.host.code}) as
          equivalent to <em>{home.title}</em> ({home.code}).
        </h3>
        <p className="muted" style={{ marginTop: 12, fontSize: 14, lineHeight: 1.6, maxWidth: 720 }}>
          {match.narrative} The recommendation is conditioned on the supplementary review
          of items listed in §5 (Gaps) where applicable.
        </p>
      </div>

      <div className="pack-section">
        <div className="section-label">§2 Subjects compared</div>
        <table className="dossier-table">
          <thead>
            <tr>
              <th></th>
              <th>Home — UTS</th>
              <th>Host — {inst.code}</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="mono" style={{color:"var(--muted)"}}>Code</td><td>{home.code}</td><td>{match.host.code}</td></tr>
            <tr><td className="mono" style={{color:"var(--muted)"}}>Title</td><td>{home.title}</td><td>{match.host.title}</td></tr>
            <tr><td className="mono" style={{color:"var(--muted)"}}>Credit value</td><td>{home.creditPoints} CP</td><td>{match.host.creditPoints} {inst.country === "SG" ? "MC" : "credits"}</td></tr>
            <tr>
              <td className="mono" style={{color:"var(--muted)"}}>Contact hours</td>
              <td>{home.contactHours}h</td>
              <td className={Math.abs(home.contactHours - match.host.contactHours) / home.contactHours > 0.15 ? "diff-flag" : ""}>
                {match.host.contactHours}h
                {Math.abs(home.contactHours - match.host.contactHours) / home.contactHours > 0.15 && " ⚠"}
              </td>
            </tr>
            <tr>
              <td className="mono" style={{color:"var(--muted)"}}>Assessment</td>
              <td>{home.assessment.map(a => a.kind + " " + a.weight + "%").join(" · ")}</td>
              <td>{match.host.assessment.map(a => a.kind + " " + a.weight + "%").join(" · ")}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="pack-section">
        <div className="section-label">§3 Confidence assessment</div>
        <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 40, padding: 24, background: "var(--bg-2)", borderRadius: 8 }}>
          <div>
            <ConfidencePercent score={match.score} large />
            <div style={{ marginTop: 8 }}><ConfidenceTier tier={match.tier} /></div>
          </div>
          <ConfidenceStacked dims={match.dims} />
        </div>
      </div>

      <div className="pack-section">
        <div className="section-label">§4 Learning-outcome alignment</div>
        <table className="dossier-table">
          <thead>
            <tr>
              <th style={{ width: 36 }}>#</th>
              <th>UTS learning outcome</th>
              <th>Host coverage</th>
              <th style={{ width: 110 }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {home.los.map((lo, i) => {
              const tier = i < (match.dims.learning >= 90 ? 5 : match.dims.learning >= 75 ? 4 : 3) ? "match"
                : i < home.los.length - 1 ? "weak" : "miss";
              const labels = { match: "Aligned", weak: "Partial", miss: "Gap" };
              return (
                <tr key={i}>
                  <td className="mono" style={{color:"var(--muted)"}}>{String(i+1).padStart(2,"0")}</td>
                  <td>{lo}</td>
                  <td>{match.host.los[Math.min(i, match.host.los.length-1)]}</td>
                  <td className={tier === "miss" ? "diff-flag" : ""}>{labels[tier]}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="pack-section">
        <div className="section-label">§5 Strengths, risks &amp; gaps</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, marginTop: 12 }}>
          <DossierList title="Strengths" items={match.strengths} />
          <DossierList title="Risks"     items={match.risks} />
          <DossierList title="Gaps"      items={match.missing.length ? match.missing : ["None identified"]} />
        </div>
      </div>

      <div className="signoff">
        <div>
          <div className="sig"></div>
          <div className="sig-label">Reviewer · M. Tran</div>
        </div>
        <div>
          <div className="sig"></div>
          <div className="sig-label">Faculty Chair</div>
        </div>
        <div>
          <div className="sig"></div>
          <div className="sig-label">Date</div>
        </div>
      </div>
    </div>
  );
}

function DossierList({ title, items }) {
  return (
    <div>
      <div className="mono" style={{ fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 10 }}>{title}</div>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8, fontSize: 13.5, lineHeight: 1.5 }}>
        {items.map((s, i) => <li key={i} style={{ display: "grid", gridTemplateColumns: "14px 1fr", gap: 6 }}><span className="muted mono">—</span><span>{s}</span></li>)}
      </ul>
    </div>
  );
}

function SummaryLayout({ home, match }) {
  const data = window.CB_DATA;
  const inst = data.INSTITUTIONS[match.hostInst];
  const [open, setOpen] = React.useState({ los: true, evidence: false, audit: false });
  const tog = (k) => setOpen(o => ({ ...o, [k]: !o[k] }));

  return (
    <div className="summary-card">
      <div className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--muted)" }}>
        UTS · Credit Recognition Committee · One-page summary
      </div>
      <h1  style={{ fontSize: 36, marginTop: 8, marginBottom: 6 }}>
        {home.title} <span className="muted">↔</span> {match.host.title}
      </h1>
      <div className="mono" style={{ fontSize: 11, color: "var(--muted)", letterSpacing: "0.04em" }}>
        UTS {home.code} · {inst.code} {match.host.code} · {inst.city}
      </div>

      <div className="verdict-block">
        <div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 8 }}>Recommendation</div>
          <div  style={{ fontSize: 26, lineHeight: 1.2 }}>
            {match.tier === "strong" ? "Approve as direct equivalent."
              : match.tier === "partial" ? "Approve with conditions."
              : "Decline equivalence."}
          </div>
          <div className="row" style={{ marginTop: 14 }}>
            <ConfidencePercent score={match.score} />
            <div style={{ marginLeft: 12 }}>
              <ConfidenceTier tier={match.tier} />
            </div>
          </div>
        </div>
        <div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 8 }}>Confidence by dimension</div>
          <ConfidenceStacked dims={match.dims} />
        </div>
      </div>

      <div  style={{ fontSize: 17, fontStyle: "italic", lineHeight: 1.5, color: "var(--ink-2)", maxWidth: 680 }}>
        "{match.narrative}"
      </div>

      <div className="collapsible">
        <h4 onClick={() => tog("los")}>
          Learning-outcome alignment
          <span className="toggle">{open.los ? "− collapse" : "+ expand"}</span>
        </h4>
        {open.los && (
          <div className="collapsible-body">
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
              {home.los.map((lo, i) => {
                const tier = i < (match.dims.learning >= 90 ? 5 : match.dims.learning >= 75 ? 4 : 3) ? "match"
                  : i < home.los.length - 1 ? "weak" : "miss";
                const sym = tier === "match" ? "●" : tier === "weak" ? "◐" : "○";
                const c = tier === "match" ? "var(--success)" : tier === "weak" ? "var(--warn)" : "var(--danger)";
                return (
                  <li key={i} style={{ display: "grid", gridTemplateColumns: "16px 24px 1fr", gap: 8 }}>
                    <span className="mono" style={{ color: c }}>{sym}</span>
                    <span className="mono" style={{color:"var(--muted)"}} style={{ fontSize: 11 }}>{String(i+1).padStart(2,"0")}</span>
                    <span style={{ color: "var(--ink)" }}>{lo}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      <div className="collapsible">
        <h4 onClick={() => tog("evidence")}>
          Strengths, risks &amp; gaps
          <span className="toggle">{open.evidence ? "− collapse" : "+ expand"}</span>
        </h4>
        {open.evidence && (
          <div className="collapsible-body">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
              <DossierList title="Strengths" items={match.strengths} />
              <DossierList title="Risks"     items={match.risks} />
              <DossierList title="Gaps"      items={match.missing.length ? match.missing : ["None identified"]} />
            </div>
          </div>
        )}
      </div>

      <div className="collapsible">
        <h4 onClick={() => tog("audit")}>
          Audit trail &amp; signatures
          <span className="toggle">{open.audit ? "− collapse" : "+ expand"}</span>
        </h4>
        {open.audit && (
          <div className="collapsible-body">
            <div className="mono" style={{ fontSize: 12, lineHeight: 1.7 }}>
              v3 · M. Tran · 06 May 2026 · marked needs-review<br/>
              v2 · cb-extract-2.4 · 22 Apr 2026 · auto-generated<br/>
              v1 · A. Chen · 18 Apr 2026 · submitted
            </div>
            <div className="signoff">
              <div><div className="sig"></div><div className="sig-label">Reviewer</div></div>
              <div><div className="sig"></div><div className="sig-label">Chair</div></div>
              <div><div className="sig"></div><div className="sig-label">Date</div></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

window.ApprovalPack = ApprovalPack;
