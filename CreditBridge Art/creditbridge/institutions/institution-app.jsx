// Institution-only app shell.

const { useState: uSI_, useEffect: uEI_ } = React;

function InstitutionApp() {
  const tweaks = window.useTweaks(window.CB_TWEAK_DEFAULTS);
  const [route, setRoute] = uSI_("queue");
  const [activeSubject, setActiveSubject] = uSI_("uts-37233");
  const [activeMatch, setActiveMatch]     = uSI_("m-3723301");
  const [decisions, setDecisions]         = uSI_({});
  const [parseResult, setParseResult]     = uSI_(null);
  function setDecision(id, status) { setDecisions(d => ({ ...d, [id]: status })); }

  uEI_(() => {
    const h = window.location.hash.replace("#", "");
    if (h && ["upload","queue","detail","pack"].includes(h)) setRoute(h);
  }, []);
  uEI_(() => { window.location.hash = route; }, [route]);

  let page;
  if (route === "upload")       page = <InstitutionUpload setRoute={setRoute} setParseResult={setParseResult} />;
  else if (route === "queue")   page = <ReviewQueue setRoute={setRoute} setActiveSubject={setActiveSubject} setActiveMatch={setActiveMatch} decisions={decisions} />;
  else if (route === "detail")  page = <MatchDetail activeMatch={activeMatch} activeSubject={activeSubject} setRoute={setRoute} tweaks={tweaks.values} decisions={decisions} setDecision={setDecision} />;
  else if (route === "pack")    page = <ApprovalPack activeMatch={activeMatch} activeSubject={activeSubject} setRoute={setRoute} tweaks={tweaks.values} />;

  const navItems = [
    ["queue",    "Review queue",  "≡"],
    ["upload",   "Add outline",   "+"],
  ];
  const reviewItems = [
    ["detail",   "Open match",    "≈"],
    ["pack",     "Approval pack", "▤"],
  ];

  const labels = {
    upload:  ["Institution", "Add outline"],
    queue:   ["Institution", "Review queue"],
    detail:  ["Institution", "Match detail"],
    pack:    ["Institution", "Approval pack"],
  };
  const [parent, current] = labels[route] || labels.queue;

  return (
    <div className="app">
      <aside className="sidebar">
        <button className="brand" onClick={() => setRoute("queue")}>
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
          <div className="nav-label">Institution</div>
          {navItems.map(([id, label, g]) => (
            <button key={id} aria-current={route === id ? "page" : undefined} onClick={() => setRoute(id)}>
              <span className="glyph">{g}</span>{label}
              {id === "queue" && <span className="count">7</span>}
            </button>
          ))}
        </div>
        <div className="nav-group">
          <div className="nav-label">Active review</div>
          {reviewItems.map(([id, label, g]) => (
            <button key={id} aria-current={route === id ? "page" : undefined} onClick={() => setRoute(id)}>
              <span className="glyph">{g}</span>{label}
            </button>
          ))}
          <button><span className="glyph">⚙</span>Settings</button>
          <button><span className="glyph">?</span>Help &amp; docs</button>
        </div>
        <div className="footer">
          <div className="userline">
            <span className="avatar">MT</span>
            <div className="info">
              <span className="name">Maya Tran</span>
              <span className="sub">Reviewer · UTS</span>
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
            <input placeholder="Search outlines, partners, decisions…" />
            <span className="kbd">⌘K</span>
          </div>
          <div className="top-actions">
            <Button variant="ghost" size="sm">Notifications</Button>
            <Button size="sm" onClick={() => setRoute("upload")}>+ New outline</Button>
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

ReactDOM.createRoot(document.getElementById("root")).render(<InstitutionApp />);
