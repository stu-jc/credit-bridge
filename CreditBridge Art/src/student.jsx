// Student dashboard, search, and results.

const { useState: uS_, useMemo: uM_ } = React;

function StudentDashboard({ setRoute, setActiveSubject }) {
  const subjects = window.CB_DATA.HOME_SUBJECTS;
  const sideListStyle = { listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 2 };
  const sideBtnStyle = (active) => ({
    width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "7px 10px", borderRadius: 4, fontSize: 13, textAlign: "left",
    background: active ? "var(--primary-soft)" : "transparent",
    color: active ? "var(--primary-ink)" : "var(--ink-2)",
    fontWeight: active ? 500 : 400,
  });
  const countStyle = { fontFamily: "var(--mono)", fontSize: 10.5, color: "var(--muted-2)", background: "var(--bg-3)", padding: "1px 6px", borderRadius: 10 };

  return (
    <div className="page-enter">
      <div className="page-head">
        <div>
          <Eyebrow>Student · UTS · Bachelor of IT</Eyebrow>
          <h1 style={{ marginTop: 6 }}>Welcome back, Aditi.</h1>
          <div className="sub">
            Pick a subject from your transcript to find equivalent host options on exchange,
            or search the catalogue directly.
          </div>
        </div>
        <Button onClick={() => setRoute("search")}>Search the catalogue →</Button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: 24, alignItems: "start" }}>
        <aside className="card" style={{ padding: 14, position: "sticky", top: 80 }}>
          <Eyebrow>Exchange shortlist</Eyebrow>
          <ul style={{ ...sideListStyle, marginTop: 10 }}>
            <li><button style={sideBtnStyle(true)}>NUS · National University of Singapore <span style={countStyle}>primary</span></button></li>
            <li><button style={sideBtnStyle(false)}>NTU · Nanyang Technological University</button></li>
            <li><button style={sideBtnStyle(false)}>SMU · Singapore Management University</button></li>
            <li><button style={sideBtnStyle(false)}>Imperial College London</button></li>
            <li><button style={sideBtnStyle(false)}>UC Berkeley</button></li>
            <li><button style={sideBtnStyle(false)}>Tsinghua University</button></li>
          </ul>
          <hr className="rule" />
          <Eyebrow>Status</Eyebrow>
          <ul style={{ ...sideListStyle, marginTop: 10 }}>
            <li><button style={sideBtnStyle(false)}>Approved <span style={countStyle}>2</span></button></li>
            <li><button style={sideBtnStyle(false)}>Needs review <span style={countStyle}>3</span></button></li>
            <li><button style={sideBtnStyle(false)}>Draft <span style={countStyle}>1</span></button></li>
          </ul>
        </aside>

        <main>
          <Eyebrow>Your subjects · Autumn 2026</Eyebrow>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
            {subjects.map(s => {
              const matches = window.CB_DATA.MATCHES[s.id] || [];
              const top = matches[0];
              return (
                <button
                  key={s.id}
                  className="card"
                  style={{ textAlign: "left", padding: 18, cursor: "pointer", display: "flex", flexDirection: "column", gap: 8 }}
                  onClick={() => { setActiveSubject(s.id); setRoute("search"); }}
                >
                  <div className="mono" style={{ fontSize: 11, color: "var(--primary)", letterSpacing: "0.04em", fontWeight: 600 }}>
                    UTS · {s.code}
                  </div>
                  <div style={{ fontSize: 17, lineHeight: 1.25, fontWeight: 500, letterSpacing: "-0.01em" }}>{s.title}</div>
                  <div className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                    {s.contactHours}h · {s.creditPoints} CP · {s.semester}
                  </div>
                  <div style={{ flex: 1 }}></div>
                  <div className="between" style={{ paddingTop: 10, borderTop: "1px solid var(--hairline-2)" }}>
                    <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                      {matches.length} candidate{matches.length === 1 ? "" : "s"}
                    </span>
                    {top && (
                      <span className="mono" style={{ fontSize: 11, color: "var(--ink)", fontWeight: 600 }}>
                        Best: {Math.round(top.score * 100)}% · {window.CB_DATA.INSTITUTIONS[top.hostInst].code}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}

function StudentSearch({ activeSubject, setActiveSubject, setActiveMatch, setRoute, tweaks }) {
  const data = window.CB_DATA;
  const [query, setQuery] = uS_("");
  const [hostFilter, setHostFilter] = uS_("all");

  const home = data.HOME_SUBJECTS.find(s => s.id === activeSubject) || data.HOME_SUBJECTS[0];
  const allMatches = data.MATCHES[home.id] || [];

  const matches = uM_(() => {
    let m = allMatches;
    if (hostFilter !== "all") m = m.filter(x => x.hostInst === hostFilter);
    if (query.trim()) {
      const q = query.toLowerCase();
      m = m.filter(x =>
        x.host.title.toLowerCase().includes(q) ||
        x.host.code.toLowerCase().includes(q) ||
        data.INSTITUTIONS[x.hostInst].name.toLowerCase().includes(q)
      );
    }
    return m;
  }, [allMatches, query, hostFilter]);

  const hostInsts = uM_(() => Array.from(new Set(allMatches.map(m => m.hostInst))), [allMatches]);

  return (
    <div className="page-enter">
      <Eyebrow>Search · UTS catalogue ↔ exchange partners</Eyebrow>
      <h2  style={{ marginTop: 8, marginBottom: 18 }}>
        Where does <em style={{ color: "var(--primary)" }}>{home.title}</em> travel?
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 24, alignItems: "start" }}>
        <div>
          <div className="search-shell">
            <span className="search-marker">⌕ search</span>
            <input
              autoFocus
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Filter host subjects, codes or institutions…"
            />
            <span className="kbd">/</span>
          </div>

          <div className="results-meta">
            <div>
              <span className="mono">{matches.length}</span> candidate{matches.length === 1 ? "" : "s"}
              {" · ranked by AI confidence"}
            </div>
            <div className="filters">
              <span className="mono" style={{ fontSize: 11, color: "var(--muted-2)", letterSpacing: "0.06em" }}>HOST</span>
              <select
                value={hostFilter}
                onChange={e => setHostFilter(e.target.value)}
                style={{
                  background: "var(--bg)", border: "1px solid var(--hairline)", borderRadius: 4,
                  padding: "5px 8px", fontSize: 12,
                }}
              >
                <option value="all">All institutions</option>
                {hostInsts.map(h => (
                  <option key={h} value={h}>{data.INSTITUTIONS[h].name}</option>
                ))}
              </select>
            </div>
          </div>

          {matches.length === 0 ? (
            <div className="card text-center" style={{ padding: 40, color: "var(--muted)" }}>
              <div  style={{ fontSize: 24, marginBottom: 6 }}>No candidates match.</div>
              <div className="mono" style={{ fontSize: 12 }}>Clear filters to see all options.</div>
            </div>
          ) : matches.map((m, i) => (
            <MatchRow
              key={m.id}
              match={m}
              rank={i + 1}
              tweaks={tweaks}
              onOpen={() => { setActiveMatch(m.id); setRoute("detail"); }}
            />
          ))}
        </div>

        <aside style={{ position: "sticky", top: 80 }}>
          <div className="card" style={{ padding: 18 }}>
            <Eyebrow>Home subject</Eyebrow>
            <div  style={{ fontSize: 22, marginTop: 6, marginBottom: 6 }}>{home.title}</div>
            <div className="mono" style={{ fontSize: 11, color: "var(--primary)", fontWeight: 600 }}>
              UTS · {home.code}
            </div>
            <hr className="rule" />
            <div className="col" style={{ gap: 10 }}>
              <Row label="Credit points" value={home.creditPoints + " CP"} />
              <Row label="Contact hours" value={home.contactHours + "h"} />
              <Row label="Level" value={home.level} />
              <Row label="Semester" value={home.semester} />
            </div>
            <hr className="rule" />
            <Eyebrow>Switch subject</Eyebrow>
            <div className="col" style={{ gap: 4, marginTop: 10 }}>
              {data.HOME_SUBJECTS.map(s => (
                <button
                  key={s.id}
                  onClick={() => setActiveSubject(s.id)}
                  className="mono"
                  style={{
                    textAlign: "left", padding: "6px 8px", borderRadius: 4,
                    fontSize: 11, letterSpacing: "0.04em",
                    background: s.id === home.id ? "var(--ink)" : "transparent",
                    color: s.id === home.id ? "var(--bg)" : "var(--muted)",
                  }}
                >
                  {s.code} · {s.title}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="between" style={{ fontSize: 13 }}>
      <span className="mono" style={{ fontSize: 10.5, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--muted-2)" }}>{label}</span>
      <span>{value}</span>
    </div>
  );
}

function MatchRow({ match, rank, tweaks, onOpen }) {
  const inst = window.CB_DATA.INSTITUTIONS[match.hostInst];
  return (
    <div className="match-row" onClick={onOpen}>
      <div className="rank">
        {String(rank).padStart(2, "0")}
        <small>RANK</small>
      </div>
      <div>
        <div className="title">{match.host.title}</div>
        <div className="meta">
          {inst.code} · {inst.city.toUpperCase()} · {match.host.code} · {match.host.contactHours}h
        </div>
        <div style={{ marginTop: 8 }}>
          <Chip status={match.status} />
        </div>
      </div>
      <div className="conf-cell">
        <ConfidenceDisplay match={match} style={tweaks.confidenceStyle} />
      </div>
      <div className="arrow">open →</div>
    </div>
  );
}

Object.assign(window, { StudentDashboard, StudentSearch });
