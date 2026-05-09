// Student-only app shell.

const { useState: uSS_, useEffect: uES_ } = React;

function StudentApp() {
  const tweaks = window.useTweaks(window.CB_TWEAK_DEFAULTS);
  const [route, setRoute] = uSS_("student");
  const [activeSubject, setActiveSubject] = uSS_("uts-37233");
  const [activeMatch, setActiveMatch]     = uSS_("m-3723301");
  const [decisions, setDecisions]         = uSS_({});
  function setDecision(id, status) { setDecisions(d => ({ ...d, [id]: status })); }

  uES_(() => {
    const h = window.location.hash.replace("#", "");
    if (h && ["student","search","detail","pack"].includes(h)) setRoute(h);
  }, []);
  uES_(() => { window.location.hash = route; }, [route]);

  let page;
  if (route === "student")      page = <StudentDashboard setRoute={setRoute} setActiveSubject={setActiveSubject} />;
  else if (route === "search")  page = <StudentSearch activeSubject={activeSubject} setActiveSubject={setActiveSubject} setActiveMatch={setActiveMatch} setRoute={setRoute} tweaks={tweaks.values} />;
  else if (route === "detail")  page = <MatchDetail activeMatch={activeMatch} activeSubject={activeSubject} setRoute={setRoute} tweaks={tweaks.values} decisions={decisions} setDecision={setDecision} />;
  else if (route === "pack")    page = <ApprovalPack activeMatch={activeMatch} activeSubject={activeSubject} setRoute={setRoute} tweaks={tweaks.values} />;

  const navItems = [
    ["student",  "Dashboard",     "◇"],
    ["search",   "Subject search","⌕"],
    ["detail",   "Match detail",  "≈"],
    ["pack",     "Approval pack", "≡"],
  ];

  const labels = {
    student: ["Workspace", "Dashboard"],
    search:  ["Workspace", "Subject search"],
    detail:  ["Workspace", "Match detail"],
    pack:    ["Workspace", "Approval pack"],
  };
  const [parent, current] = labels[route] || labels.student;

  return (
    <div className="app">
      <aside className="sidebar">
        <button className="brand" onClick={() => setRoute("student")}>
          <span className="mark"></span>
          <span>CreditBridge</span>
        </button>
        <div className="org">
          <div className="crest">UTS</div>
          <div className="info">
            <span className="name">Aditi Chen</span>
            <span className="sub">Bachelor of IT · 2026</span>
          </div>
          <span className="chev">▾</span>
        </div>
        <div className="nav-group">
          <div className="nav-label">Student</div>
          {navItems.map(([id, label, g]) => (
            <button key={id} aria-current={route === id ? "page" : undefined} onClick={() => setRoute(id)}>
              <span className="glyph">{g}</span>{label}
            </button>
          ))}
          <button><span className="glyph">⚙</span>Settings</button>
          <button><span className="glyph">?</span>Help &amp; docs</button>
        </div>
        <div className="footer">
          <div className="userline">
            <span className="avatar">AC</span>
            <div className="info">
              <span className="name">Aditi Chen</span>
              <span className="sub">Student · UTS</span>
            </div>
          </div>
        </div>
      </aside>
      <div className="workspace">
        <div className="topbar">
          <div className="crumbs">
            <button>{parent}</button>
            <span className="sep">/</span>
            <span className="current">{current}</span>
          </div>
          <div className="top-search">
            <span className="mono">⌕</span>
            <input placeholder="Search subjects, partners…" />
            <span className="kbd">⌘K</span>
          </div>
          <div className="top-actions">
            <Button variant="ghost" size="sm">Notifications</Button>
            <Button size="sm" onClick={() => setRoute("search")}>+ New search</Button>
          </div>
        </div>
        <div className="content">{page}</div>
      </div>

      <window.TweaksPanel>
        <window.TweakSection label="Match confidence">
          <window.TweakSelect
            label="Display style"
            value={tweaks.values.confidenceStyle}
            onChange={(v) => tweaks.setTweak("confidenceStyle", v)}
            options={[
              { value: "stacked",   label: "Stacked bars" },
              { value: "percent",   label: "Numerical %" },
              { value: "tier",      label: "Tier (Strong / Partial / Weak)" },
              { value: "narrative", label: "Plain-English narrative" },
            ]}
          />
        </window.TweakSection>
        <window.TweakSection label="Approval pack">
          <window.TweakRadio
            label="Layout"
            value={tweaks.values.packLayout}
            onChange={(v) => tweaks.setTweak("packLayout", v)}
            options={[
              { value: "dossier", label: "Dossier" },
              { value: "summary", label: "Summary" },
            ]}
          />
        </window.TweakSection>
      </window.TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<StudentApp />);
