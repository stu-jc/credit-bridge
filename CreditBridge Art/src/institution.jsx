// Institution flow: upload → parse → reviewer queue.

const { useState: uS2_, useEffect: uE2_, useRef: uR2_ } = React;

function InstitutionUpload({ setRoute, setParseResult }) {
  const [tab, setTab] = uS2_("paste");
  const [text, setText] = uS2_("");
  const [drag, setDrag] = uS2_(false);
  const [stage, setStage] = uS2_("idle"); // idle | parsing | success | invalid | failure | partial

  function runParse(input, mode) {
    setStage("parsing");
    setTimeout(() => {
      if (mode === "fail")    return setStage("failure");
      if (mode === "invalid") return setStage("invalid");
      if (mode === "partial") return setStage("partial");
      setStage("success");
    }, 1400);
  }

  return (
    <div className="page-enter">
      <Eyebrow>Institution · UTS Credit Recognition Office</Eyebrow>
      <h2  style={{ marginTop: 8, marginBottom: 8 }}>
        Add a partner outline
      </h2>
      <p className="muted" style={{ maxWidth: 620, marginBottom: 24 }}>
        Paste raw outline text, drop a PDF, or sync from a partner catalogue.
        We'll extract structured fields and queue a candidate match.
      </p>

      <div className="upload-tabs">
        {[["paste","Paste text"],["upload","Upload PDF"],["sync","Sync partner"]].map(([id,label]) => (
          <button key={id} aria-current={tab===id ? "true" : undefined} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {tab === "paste" && stage === "idle" && (
        <div className="col" style={{ gap: 14 }}>
          <textarea
            className="paste-area"
            placeholder="Paste a partner subject outline here — title, learning outcomes, contact hours, assessment, prerequisites…"
            value={text}
            onChange={e => setText(e.target.value)}
          />
          <div className="row" style={{ justifyContent: "space-between" }}>
            <Button variant="ghost" size="sm" onClick={() => setText(window.CB_DATA.SAMPLE_OUTLINE)}>
              Use sample (NUS MA1101R)
            </Button>
            <div className="row" style={{ gap: 8 }}>
              <Button variant="ghost" onClick={() => runParse(text, "invalid")}>Test invalid</Button>
              <Button variant="ghost" onClick={() => runParse(text, "fail")}>Test failure</Button>
              <Button onClick={() => runParse(text, "ok")} disabled={!text.trim()}>Extract structure →</Button>
            </div>
          </div>
        </div>
      )}

      {tab === "upload" && stage === "idle" && (
        <div
          className={"upload-zone" + (drag ? " drag" : "")}
          onDragOver={e => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={e => { e.preventDefault(); setDrag(false); runParse("", "ok"); }}
        >
          <div  style={{ fontSize: 28, marginBottom: 6 }}>Drop a PDF or DOCX outline here</div>
          <div className="muted mono" style={{ fontSize: 11, letterSpacing: "0.06em" }}>OR CLICK TO BROWSE · MAX 20MB · BATCH UP TO 50 FILES</div>
          <div style={{ marginTop: 18 }}>
            <Button onClick={() => runParse("", "ok")}>Browse files</Button>
          </div>
        </div>
      )}

      {tab === "sync" && stage === "idle" && (
        <div className="card">
          <Eyebrow>Connected partners</Eyebrow>
          <div style={{ marginTop: 14 }}>
            {[
              ["NUS · National University of Singapore", "Last sync 2 hours ago · 1,184 subjects"],
              ["NTU · Nanyang Technological University", "Last sync yesterday · 942 subjects"],
              ["SMU · Singapore Management University",  "Last sync 3 days ago · 268 subjects"],
              ["Imperial College London",                "Pending invitation"],
            ].map(([name, meta], i) => (
              <div key={i} className="between" style={{ padding: "12px 0", borderTop: i ? "1px dashed var(--hairline)" : "none" }}>
                <div>
                  <div style={{ fontWeight: 500 }}>{name}</div>
                  <div className="mono" style={{color:"var(--muted)"}} style={{ fontSize: 11 }}>{meta}</div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => runParse("", "ok")}>Sync now</Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {stage === "parsing" && (
        <div className="card text-center" style={{ padding: 56 }}>
          <Spinner />
          <div  style={{ fontSize: 24, marginTop: 14 }}>Extracting structure…</div>
          <div className="mono" style={{color:"var(--muted)"}} style={{ fontSize: 11, letterSpacing: "0.06em", marginTop: 8 }}>
            DETECTING LEARNING OUTCOMES · CONTACT HOURS · ASSESSMENT
          </div>
        </div>
      )}

      {stage === "invalid" && (
        <ParseInvalid onRetry={() => setStage("idle")} />
      )}

      {stage === "failure" && (
        <ParseFailure onRetry={() => setStage("idle")} />
      )}

      {(stage === "success" || stage === "partial") && (
        <ParseSuccess
          partial={stage === "partial"}
          onCancel={() => setStage("idle")}
          onConfirm={() => { setParseResult({ ok: true }); setRoute("queue"); }}
        />
      )}
    </div>
  );
}

function ParseInvalid({ onRetry }) {
  return (
    <div className="col" style={{ gap: 16 }}>
      <Banner kind="warn" label="UNRECOGNISED">
        We couldn't identify a subject outline. Common causes: scanned image without OCR, marketing brochure, course catalogue index page.
      </Banner>
      <div className="card">
        <Eyebrow>What we expected</Eyebrow>
        <ul style={{ marginTop: 12, paddingLeft: 18, color: "var(--muted)", lineHeight: 1.7 }}>
          <li>A subject title and code</li>
          <li>A learning-outcomes section</li>
          <li>Contact hours or credit value</li>
          <li>Assessment breakdown</li>
        </ul>
        <Button onClick={onRetry} style={{ marginTop: 14 }}>Try a different file →</Button>
      </div>
    </div>
  );
}

function ParseFailure({ onRetry }) {
  return (
    <div className="col" style={{ gap: 16 }}>
      <Banner kind="error" label="AI UNAVAILABLE">
        The extraction service is temporarily unavailable. Your file is queued and will be processed when the service returns.
      </Banner>
      <div className="card">
        <div  style={{ fontSize: 22, marginBottom: 10 }}>Fallback workflow</div>
        <p className="muted" style={{ fontSize: 14, lineHeight: 1.6, maxWidth: 560 }}>
          You can still register the outline manually using the structured form, and any
          AI-suggested matches will arrive in the review queue once service resumes.
          Your existing approvals are unaffected.
        </p>
        <div className="row" style={{ gap: 8, marginTop: 14 }}>
          <Button>Open manual form</Button>
          <Button variant="ghost" onClick={onRetry}>Try again</Button>
        </div>
      </div>
    </div>
  );
}

function ParseSuccess({ partial, onCancel, onConfirm }) {
  const fields = [
    { key: "Title",         val: "Linear Algebra I",                 conf: 0.99 },
    { key: "Code",          val: "MA1101R",                          conf: 0.99 },
    { key: "Institution",   val: "National University of Singapore", conf: 0.99 },
    { key: "Credit value",  val: "4 MC",                             conf: 0.94 },
    { key: "Contact hours", val: "52h (3 lectures + 1 tutorial × 13)", conf: 0.91 },
    { key: "Prerequisites", val: "Singapore-Cambridge GCE 'A' Level Mathematics", conf: 0.78 },
    { key: "Semester",      val: "Sem 1, AY 2025/26",                conf: 0.86 },
    { key: "Textbook",      val: partial ? null : "Friedberg, Insel & Spence (5th ed.)", conf: partial ? 0 : 0.74, miss: partial },
    { key: "LO count",      val: "5 outcomes (parsed below)",        conf: 0.92 },
    { key: "Assessment",    val: "Tutorials 20% · Midterm 30% · Final 50%", conf: 0.95, flag: partial },
  ];
  return (
    <div className="col" style={{ gap: 16 }}>
      <Banner kind={partial ? "warn" : "info"} label={partial ? "PARTIAL" : "EXTRACTED"}>
        {partial
          ? "Most fields extracted; 1 missing and 1 low-confidence. Review before submitting."
          : "Outline parsed cleanly. Review extracted fields and confirm to queue for matching."}
      </Banner>
      <div className="parse-stage">
        <div>
          <Eyebrow>Source document</Eyebrow>
          <div className="parse-doc" style={{ marginTop: 10 }}>
            <ParseHighlighted partial={partial} />
          </div>
        </div>
        <div>
          <Eyebrow>Extracted fields</Eyebrow>
          <div className="field-list" style={{ marginTop: 10 }}>
            {fields.map(f => (
              <div key={f.key} className={"field-row" + (f.miss ? " miss" : f.flag ? " flag" : "")}>
                <span className="key">{f.key}</span>
                <span className={"val" + (f.miss ? " missing" : "")}>
                  {f.miss ? "— not detected —" : f.val}
                </span>
                <span className="conf">{f.miss ? "—" : Math.round(f.conf * 100) + "%"}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="row" style={{ justifyContent: "flex-end", gap: 8 }}>
        <Button variant="ghost" onClick={onCancel}>Discard</Button>
        <Button onClick={onConfirm}>Queue for matching →</Button>
      </div>
    </div>
  );
}

function ParseHighlighted({ partial }) {
  return (
    <div>
      <mark>MA1101R LINEAR ALGEBRA I</mark>{"\n"}
      <mark>National University of Singapore</mark> — Department of Mathematics{"\n"}
      Modular Credits: <mark>4</mark>{"\n"}
      Semester: <mark>1, AY 2025/26</mark>{"\n\n"}
      Pre-requisites: <mark>Singapore-Cambridge GCE 'A' Level Mathematics</mark> or equivalent.{"\n\n"}
      Aims & Objectives{"\n"}
      The module is a first introduction to vector spaces, linear maps and their{"\n"}
      matrix representations.{"\n\n"}
      Learning Outcomes{"\n"}
      <mark>1. Solve linear systems by row reduction and matrix methods.</mark>{"\n"}
      <mark>2. Determine bases, dimension and rank of finite-dimensional vector spaces.</mark>{"\n"}
      <mark>3. Compute determinants and apply Cramer's rule.</mark>{"\n"}
      <mark>4. Compute eigenvalues, eigenvectors and diagonalise matrices.</mark>{"\n"}
      <mark>5. Apply orthogonality, projections and the Gram–Schmidt procedure.</mark>{"\n\n"}
      Contact Hours{"\n"}
      <mark>Lectures: 3 hours/week × 13 weeks</mark>{"\n"}
      <mark>Tutorials: 1 hour/week × 13 weeks</mark>{"\n\n"}
      Assessment{"\n"}
      <mark>Tutorials & quizzes ........... 20%</mark>{"\n"}
      {partial
        ? <mark className="flag">Midterm test .................. 30% (weighting partial)</mark>
        : <mark>Midterm test .................. 30%</mark>}{"\n"}
      <mark>Final examination ............. 50%</mark>{"\n\n"}
      {!partial && <>Textbook: <mark>Friedberg, Insel & Spence, Linear Algebra (5th ed.)</mark></>}
    </div>
  );
}

function ReviewQueue({ setRoute, setActiveSubject, setActiveMatch, decisions }) {
  const data = window.CB_DATA;
  const [filter, setFilter] = uS2_("all");
  const [q, setQ] = uS2_("");

  const rows = data.QUEUE.map(r => ({
    ...r,
    status: decisions[r.id] || r.status,
  }));
  const filtered = rows.filter(r => {
    if (filter !== "all" && r.status !== filter) return false;
    if (q.trim()) {
      const s = q.toLowerCase();
      return r.subject.toLowerCase().includes(s) || r.hostCode.toLowerCase().includes(s) || r.pair.toLowerCase().includes(s);
    }
    return true;
  });

  const counts = {
    all: rows.length,
    "needs-review": rows.filter(r => r.status === "needs-review").length,
    approved: rows.filter(r => r.status === "approved").length,
    rejected: rows.filter(r => r.status === "rejected").length,
  };

  return (
    <div className="page-enter">
      <Eyebrow>Institution · UTS Credit Recognition · Reviewer queue</Eyebrow>
      <div className="between" style={{ alignItems: "flex-end", marginBottom: 24 }}>
        <h2  style={{ marginTop: 8 }}>Review queue</h2>
        <div className="row gap-12">
          <Button variant="ghost" onClick={() => setRoute("upload")}>+ Add outline</Button>
        </div>
      </div>

      <div className="metric-grid">
        <Metric label="Pending review" value={counts["needs-review"]} delta="up" deltaText="↑ 4 vs last week" />
        <Metric label="Approved (30d)" value={counts.approved + 12} delta="up" deltaText="↑ 18% MoM" />
        <Metric label="Avg time-to-decision" value="2.3" deltaText="DAYS · target 5d" />
        <Metric label="Auto-approved (≥0.92)" value="7" deltaText="of last 24 decisions" />
      </div>

      <div className="row" style={{ gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        {[
          ["all", "All"],
          ["needs-review", "Needs review"],
          ["approved", "Approved"],
          ["rejected", "Rejected"],
        ].map(([id, label]) => (
          <button
            key={id}
            onClick={() => setFilter(id)}
            className="mono"
            style={{
              padding: "6px 12px", fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase",
              borderRadius: 4, border: "1px solid var(--hairline)",
              background: filter === id ? "var(--ink)" : "var(--bg)",
              color: filter === id ? "var(--bg)" : "var(--muted)",
            }}
          >
            {label} <span style={{ opacity: 0.7, marginLeft: 6 }}>{counts[id] ?? rows.filter(r => r.status === id).length}</span>
          </button>
        ))}
        <div style={{ flex: 1 }} />
        <div className="search-shell" style={{ padding: "4px 10px", maxWidth: 280 }}>
          <span className="search-marker">⌕</span>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Filter queue…" />
        </div>
      </div>

      <table className="queue-table">
        <thead>
          <tr>
            <th>Host subject</th>
            <th>Code</th>
            <th>Maps to</th>
            <th>Confidence</th>
            <th>Submitted</th>
            <th>Reviewer</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(r => {
            const inst = data.INSTITUTIONS[r.hostInst];
            return (
              <tr key={r.id} className="row-link" onClick={() => {
                // Map queue row → student-side detail demo
                const homeId = "uts-" + r.pair.split(" ")[1];
                if (data.MATCHES[homeId]) {
                  setActiveSubject(homeId);
                  const m = data.MATCHES[homeId].find(x => x.host.code === r.hostCode);
                  if (m) { setActiveMatch(m.id); setRoute("detail"); }
                }
              }}>
                <td>
                  <div style={{ fontWeight: 500 }}>{r.subject}</div>
                  <div className="mono" style={{color:"var(--muted)"}} style={{ fontSize: 11 }}>{inst.name}</div>
                </td>
                <td className="mono" style={{ fontSize: 12 }}>{r.hostCode}</td>
                <td className="mono" style={{ fontSize: 12 }}>{r.pair}</td>
                <td>
                  <div className="row" style={{ gap: 8 }}>
                    <span className="mono" style={{ fontSize: 13, fontWeight: 500 }}>{Math.round(r.confidence * 100)}%</span>
                    <div style={{ width: 80, height: 4, background: "var(--hairline-2)", borderRadius: 2, overflow: "hidden" }}>
                      <div style={{
                        width: (r.confidence * 100) + "%", height: "100%",
                        background: r.confidence >= 0.85 ? "var(--success)" : r.confidence >= 0.65 ? "var(--warn)" : "var(--danger)"
                      }} />
                    </div>
                  </div>
                </td>
                <td className="mono" style={{color:"var(--muted)"}} style={{ fontSize: 12 }}>{r.submitted}</td>
                <td className="mono" style={{ fontSize: 12 }}>{r.reviewer || <span className="muted">—</span>}</td>
                <td><Chip status={r.status} /></td>
                <td className="mono" style={{color:"var(--muted)"}} style={{ fontSize: 11, textAlign: "right" }}>open →</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {filtered.length === 0 && (
        <div className="card text-center" style={{ padding: 40, marginTop: 12, color: "var(--muted)" }}>
          <div  style={{ fontSize: 22 }}>No items match these filters.</div>
        </div>
      )}
    </div>
  );
}

function Metric({ label, value, delta, deltaText }) {
  return (
    <div className="metric">
      <div className="label">{label}</div>
      <div className="value">{value}</div>
      <div className={"delta" + (delta ? " " + delta : "")}>{deltaText}</div>
    </div>
  );
}

Object.assign(window, { InstitutionUpload, ReviewQueue });
