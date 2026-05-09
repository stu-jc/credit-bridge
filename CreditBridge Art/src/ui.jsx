// Shared UI primitives. Exposed on window for cross-script use.

const { useState, useEffect, useRef } = React;

function cx(...xs) { return xs.filter(Boolean).join(" "); }

function Chip({ status, children }) {
  const labels = {
    approved: "Approved",
    rejected: "Rejected",
    "needs-review": "Needs review",
    draft: "Draft",
    processing: "Processing",
  };
  const cls = (status || "draft").replace("needs-review", "review");
  return <span className={cx("chip", cls)}>{children || labels[status] || status}</span>;
}

function Button({ variant = "primary", size, children, ...rest }) {
  return (
    <button className={cx("btn", `btn-${variant}`, size && `btn-${size}`)} {...rest}>
      {children}
    </button>
  );
}

function Eyebrow({ children }) {
  return <div className="eyebrow">{children}</div>;
}

function Banner({ kind = "info", label, children }) {
  return (
    <div className={cx("banner", kind)}>
      {label && <span className="label">{label}</span>}
      <span>{children}</span>
    </div>
  );
}

function _LegacyTopbar({ route, setRoute, persona }) {
  const studentRoutes = [
    ["student",  "Dashboard"],
    ["search",   "Search"],
  ];
  const instRoutes = [
    ["upload",   "Upload"],
    ["queue",    "Review queue"],
  ];
  return (
    <div className="topbar">
      <button className="brand" onClick={() => setRoute("landing")}>
        <span className="brand-mark"></span>
        Credit<span className="brand-italic">Bridge</span>
      </button>

      <div className="nav">
        <span className="nav-label">Student</span>
        {studentRoutes.map(([id, label]) => (
          <button
            key={id}
            aria-current={route === id ? "page" : undefined}
            onClick={() => setRoute(id)}
          >{label}</button>
        ))}
        <div className="nav-section">
          <span className="nav-label">Institution</span>
          {instRoutes.map(([id, label]) => (
            <button
              key={id}
              aria-current={route === id ? "page" : undefined}
              onClick={() => setRoute(id)}
            >{label}</button>
          ))}
        </div>
      </div>

      <div className="user-chip">
        <span className="avatar">{persona === "reviewer" ? "MT" : "AC"}</span>
        <span className="mono" style={{ fontSize: 11, letterSpacing: "0.04em" }}>
          {persona === "reviewer" ? "M. Tran · UTS Reviewer" : "Aditi C. · UTS Student"}
        </span>
      </div>
    </div>
  );
}

function Spinner() { return <span className="spinner" />; }

function InstLine({ instCode, hostCode }) {
  const I = window.CB_DATA.INSTITUTIONS;
  const inst = I[instCode];
  if (!inst) return null;
  return (
    <div className="mono" style={{ fontSize: 11, color: "var(--muted)", letterSpacing: "0.05em" }}>
      {inst.code} · {inst.city.toUpperCase()} · {inst.country}
      {hostCode && <span style={{ color: "var(--primary)", fontWeight: 600, marginLeft: 8 }}>{hostCode}</span>}
    </div>
  );
}

Object.assign(window, { cx, Chip, Button, Eyebrow, Banner, Spinner, InstLine });
