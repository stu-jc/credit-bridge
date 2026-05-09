// CreditBridge — main app shell with sidebar.

const { useState: uS3_, useEffect: uE3_ } = React;

function App() {
  const tweaks = window.useTweaks(window.CB_TWEAK_DEFAULTS);
  const [route, setRoute] = uS3_("landing");
  const [activeSubject, setActiveSubject] = uS3_("uts-37233");
  const [activeMatch, setActiveMatch]     = uS3_("m-3723301");
  const [decisions, setDecisions]         = uS3_({});
  const [parseResult, setParseResult]     = uS3_(null);

  function setDecision(id, status) { setDecisions(d => ({ ...d, [id]: status })); }

  uE3_(() => {
    const h = window.location.hash.replace("#", "");
    if (h && ["landing","student","search","detail","pack","upload","queue"].includes(h)) setRoute(h);
  }, []);
  uE3_(() => { window.location.hash = route; }, [route]);

  const persona = ["upload", "queue"].includes(route) ? "reviewer" : "student";
  const isMarketing = route === "landing";

  let page;
  if (route === "landing") page = <Landing setRoute={setRoute} />;
  else if (route === "student") page = <StudentDashboard setRoute={setRoute} setActiveSubject={setActiveSubject} />;
  else if (route === "search")  page = <StudentSearch activeSubject={activeSubject} setActiveSubject={setActiveSubject} setActiveMatch={setActiveMatch} setRoute={setRoute} tweaks={tweaks.values} />;
  else if (route === "detail")  page = <MatchDetail activeMatch={activeMatch} activeSubject={activeSubject} setRoute={setRoute} tweaks={tweaks.values} decisions={decisions} setDecision={setDecision} />;
  else if (route === "pack")    page = <ApprovalPack activeMatch={activeMatch} activeSubject={activeSubject} setRoute={setRoute} tweaks={tweaks.values} />;
  else if (route === "upload")  page = <InstitutionUpload setRoute={setRoute} setParseResult={setParseResult} />;
  else if (route === "queue")   page = <ReviewQueue setRoute={setRoute} setActiveSubject={setActiveSubject} setActiveMatch={setActiveMatch} decisions={decisions} />;

  return (
    <div className={"app" + (isMarketing ? " app-marketing" : "")}>
      {!isMarketing && <Sidebar route={route} setRoute={setRoute} persona={persona} />}
      {isMarketing ? page : (
        <div className="workspace">
          <Topbar route={route} setRoute={setRoute} persona={persona} />
          <div className="content">{page}</div>
        </div>
      )}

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

function Sidebar({ route, setRoute, persona }) {
  const studentRoutes = [
    ["student",  "Dashboard",     "◇"],
    ["search",   "Subject search","⌕"],
    ["detail",   "Match detail",  "≈"],
    ["pack",     "Approval pack", "≡"],
  ];
  const instRoutes = [
    ["upload",   "Add outline",   "+"],
    ["queue",    "Review queue",  "≡"],
  ];
  return (
    <aside className="sidebar">
      <button className="brand" onClick={() => setRoute("landing")}>
        <span className="mark"></span>
        <span>CreditBridge</span>
      </button>
      <div className="org">
        <div className="crest">UTS</div>
        <div className="info">
          <span className="name">UTS Exchange Office</span>
          <span className="sub">Workspace · production</span>
        </div>
        <span className="chev">▾</span>
      </div>

      <div className="nav-group">
        <div className="nav-label">Student</div>
        {studentRoutes.map(([id, label, g]) => (
          <button key={id} aria-current={route === id ? "page" : undefined} onClick={() => setRoute(id)}>
            <span className="glyph">{g}</span>{label}
          </button>
        ))}
      </div>

      <div className="nav-group">
        <div className="nav-label">Institution</div>
        {instRoutes.map(([id, label, g]) => (
          <button key={id} aria-current={route === id ? "page" : undefined} onClick={() => setRoute(id)}>
            <span className="glyph">{g}</span>{label}
            {id === "queue" && <span className="count">7</span>}
          </button>
        ))}
        <button><span className="glyph">⚙</span>Settings</button>
        <button><span className="glyph">?</span>Help &amp; docs</button>
      </div>

      <div className="footer">
        <div className="userline">
          <span className="avatar">{persona === "reviewer" ? "MT" : "AC"}</span>
          <div className="info">
            <span className="name">{persona === "reviewer" ? "Maya Tran" : "Aditi Chen"}</span>
            <span className="sub">{persona === "reviewer" ? "Reviewer · UTS" : "Student · UTS"}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

function Topbar({ route, setRoute }) {
  const labels = {
    student: ["Workspace", "Dashboard"],
    search:  ["Workspace", "Subject search"],
    detail:  ["Workspace", "Match detail"],
    pack:    ["Workspace", "Approval pack"],
    upload:  ["Institution", "Add outline"],
    queue:   ["Institution", "Review queue"],
  };
  const [parent, current] = labels[route] || ["Workspace", "Dashboard"];
  return (
    <div className="topbar">
      <div className="crumbs">
        <button>{parent}</button>
        <span className="sep">/</span>
        <span className="current">{current}</span>
      </div>
      <div className="top-search">
        <span className="mono">⌕</span>
        <input placeholder="Search subjects, partners, decisions…" />
        <span className="kbd">⌘K</span>
      </div>
      <div className="top-actions">
        <Button variant="ghost" size="sm">Notifications</Button>
        <Button size="sm" onClick={() => setRoute("upload")}>+ New outline</Button>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
