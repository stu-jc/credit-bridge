"use client";

import Link from "next/link";

type FeatureCardProps = { glyph: string; title: string; body: string };

function FeatureCard({ glyph, title, body }: FeatureCardProps) {
  return (
    <div className="feature-card">
      <span className="glyph">{glyph}</span>
      <h3>{title}</h3>
      <p>{body}</p>
    </div>
  );
}

type ChipStatus = "approved" | "review" | "rejected";

function Chip({ status }: { status: ChipStatus }) {
  const labels: Record<ChipStatus, string> = {
    approved: "Approved",
    review: "Needs review",
    rejected: "Rejected"
  };
  return <span className={`chip ${status}`}>{labels[status]}</span>;
}

const queueRows: Array<[string, string, string, ChipStatus]> = [
  ["Linear Algebra I", "NUS · MA1101R", "94%", "approved"],
  ["Linear Algebra II", "NTU · MH1200", "81%", "review"],
  ["Linear Algebra & Groups", "Imperial · 40002", "72%", "review"],
  ["Intro to Data Science", "NUS · DSA1101", "86%", "approved"],
  ["People & Organisations", "UCL · MSIN0010", "74%", "review"]
];

const studentRows: Array<[string, string, string, number, ChipStatus]> = [
  ["1", "Linear Algebra I", "NUS · MA1101R", 94, "approved"],
  ["2", "Linear Algebra II", "NTU · MH1200", 81, "review"],
  ["3", "Linear Algebra & Groups", "Imperial · 40002", 72, "review"]
];

const universities: Array<[string, string]> = [
  ["UTS", "AU"],
  ["University of Sydney", "AU"],
  ["UNSW", "AU"],
  ["NUS", "SG"],
  ["NTU", "SG"],
  ["SMU", "SG"],
  ["Imperial College", "UK"],
  ["UCL", "UK"],
  ["Tsinghua", "CN"],
  ["UC Berkeley", "US"]
];

const integrations: Array<[string, string]> = [
  ["BAN", "Banner SIS"],
  ["PSO", "PeopleSoft Campus"],
  ["WDS", "Workday Student"],
  ["CAN", "Canvas LMS"],
  ["MDL", "Moodle"],
  ["S3", "S3 / SFTP sync"],
  ["OKT", "Okta · Azure AD"],
  ["API", "Public REST API"]
];

export default function HomePage() {
  return (
    <div className="cb-marketing">
      <header className="marketing-nav">
        <div className="inner">
          <Link href="/" className="brand">
            <span className="mark" />
            <span>CreditBridge</span>
          </Link>
          <nav>
            <button type="button">Product</button>
            <button type="button">For students</button>
            <button type="button">For institutions</button>
            <button type="button">Customers</button>
            <button type="button">Pricing</button>
            <button type="button">Docs</button>
          </nav>
          <div className="right">
            <Link href="/student" className="btn btn-ghost btn-sm">
              Sign in
            </Link>
            <Link href="/institution" className="btn btn-primary btn-sm">
              Book a demo →
            </Link>
          </div>
        </div>
      </header>

      <section className="hero-wrap">
        <div className="mkt-section hero">
          <div className="hero-pill">
            <span className="tag">New</span>
            <span>CreditBridge 2.4 · explainable matching for institutional partners</span>
          </div>
          <h1>
            The credit-transfer
            <br />
            decision platform for <span className="accent">global universities.</span>
          </h1>
          <p className="lede">
            Turn messy partner outlines into ranked, evidence-backed equivalence recommendations. Ship defensible
            decisions in days — not terms — across every exchange agreement, with a full audit trail your committee
            can sign.
          </p>
          <div className="ctas">
            <Link href="/institution" className="btn btn-primary btn-lg">
              Book a demo →
            </Link>
            <Link href="/student" className="btn btn-ghost btn-lg">
              See it in action
            </Link>
          </div>
          <div className="hero-meta">
            <div className="stat">
              <div className="num">42,000+</div>
              <div className="label">Decisions issued</div>
            </div>
            <div className="stat">
              <div className="num">12 days → 2.3</div>
              <div className="label">Avg time-to-decision</div>
            </div>
            <div className="stat">
              <div className="num">SOC&nbsp;2 · GDPR · FERPA</div>
              <div className="label">Compliance &amp; security</div>
            </div>
          </div>

          <div className="preview-frame">
            <div className="winbar">
              <div className="dot" />
              <div className="dot" />
              <div className="dot" />
              <div className="url">app.creditbridge.edu / institution / queue</div>
            </div>
            <div className="body">
              <div className="pside">
                <div className="sg">Workspace</div>
                <div className="pside-row">Dashboard</div>
                <div className="pside-row active">
                  Review queue <span className="ct">28</span>
                </div>
                <div className="pside-row">Catalogue</div>
                <div className="pside-row">Partners</div>
                <div className="sg">Insights</div>
                <div className="pside-row">Throughput</div>
                <div className="pside-row">Audit log</div>
              </div>
              <div className="pmain">
                <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>Review queue</div>
                <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 14 }}>28 pending · 4 reviewers</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {queueRows.map(([title, code, pct, status]) => (
                    <div
                      key={`${title}-${code}`}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 130px 60px 90px",
                        gap: 10,
                        padding: "8px 10px",
                        background: "var(--bg)",
                        border: "1px solid var(--hairline)",
                        borderRadius: 6,
                        fontSize: 12,
                        alignItems: "center"
                      }}
                    >
                      <span style={{ fontWeight: 500 }}>{title}</span>
                      <span className="mono" style={{ color: "var(--muted)" }}>
                        {code}
                      </span>
                      <span className="mono" style={{ fontWeight: 600, color: "var(--ink)" }}>
                        {pct}
                      </span>
                      <Chip status={status} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="logo-bar">
        <div className="logo-bar-inner">
          <div className="label">Trusted by exchange offices at</div>
          <div className="logos">
            {universities.map(([name, country]) => (
              <span key={name} className="uni">
                {name}
                <span className="country">{country}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="mkt-section">
          <div className="section-head">
            <div className="eyebrow">Platform</div>
            <h2>Every step of the credit-transfer workflow, in one system of record.</h2>
            <p>
              From partner outline ingestion to committee sign-off, CreditBridge gives exchange offices a single,
              auditable workspace — not another inbox to manage.
            </p>
          </div>
          <div className="feature-grid">
            <FeatureCard
              glyph="◇"
              title="Outline ingestion"
              body="Paste, drop or sync subject outlines from any partner. Structured fields are extracted with confidence scores you can act on."
            />
            <FeatureCard
              glyph="≈"
              title="Explainable matching"
              body="Every candidate equivalence is scored across LO, content, hours and assessment — with the source sentences that justify it."
            />
            <FeatureCard
              glyph="✓"
              title="Reviewer queue"
              body="Triaged by confidence, assigned by reviewer, and SLA-tracked. Approve, reject or escalate without leaving the page."
            />
            <FeatureCard
              glyph="≡"
              title="Approval Packs"
              body="One-click committee-ready dossiers. Print, export, or send for signature directly from a decision."
            />
            <FeatureCard
              glyph="↻"
              title="Partner sync"
              body="Connect to partner catalogues over SFTP, S3 or REST. Re-runs propagate updates without breaking existing approvals."
            />
            <FeatureCard
              glyph="⚿"
              title="Audit & access"
              body="SSO, SAML, role-based scopes, full immutable history. Pass internal audit and accreditation reviews without scrambling."
            />
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ background: "var(--bg-2)" }}>
        <div className="mkt-section mkt-split">
          <div className="copy">
            <div className="eyebrow" style={{ marginBottom: 10 }}>
              For students
            </div>
            <h2>Search a subject. See where it travels.</h2>
            <p>
              Students paste a subject from their transcript and see ranked host-equivalent options across every
              partner — with confidence, evidence and the gaps to ask about. No more PDF archaeology, no more
              &ldquo;email the office.&rdquo;
            </p>
            <ul className="check-list">
              <li>Ranked matches across every active exchange agreement</li>
              <li>Confidence scores broken down by dimension</li>
              <li>Status visible in real time as reviewers decide</li>
              <li>Pre-approval workflow with audit trail</li>
            </ul>
            <div style={{ marginTop: 24 }}>
              <Link href="/student" className="btn btn-primary">
                Try the student view →
              </Link>
            </div>
          </div>
          <div className="visual">
            <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 12.5 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "6px 10px",
                  background: "var(--bg-2)",
                  border: "1px solid var(--hairline)",
                  borderRadius: 6,
                  color: "var(--muted)",
                  fontFamily: "var(--mono)",
                  fontSize: 11
                }}
              >
                <span>⌕</span>
                <span>Linear Algebra</span>
              </div>
              {studentRows.map(([rank, title, code, pct, status]) => (
                <div
                  key={String(rank)}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "20px 1fr 70px 70px",
                    gap: 10,
                    padding: "10px 12px",
                    background: "var(--bg)",
                    border: "1px solid var(--hairline)",
                    borderRadius: 6,
                    alignItems: "center"
                  }}
                >
                  <span className="mono" style={{ color: "var(--muted-2)", fontSize: 11 }}>
                    {rank}
                  </span>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: 13 }}>{title}</div>
                    <div className="mono" style={{ fontSize: 10.5, color: "var(--muted)" }}>
                      {code}
                    </div>
                  </div>
                  <span className="mono" style={{ fontWeight: 600 }}>
                    {pct}%
                  </span>
                  <Chip status={status} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="mkt-section mkt-split flip">
          <div className="visual">
            <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 12 }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
                {[
                  ["28", "Pending"],
                  ["156", "Approved · 30d"],
                  ["2.3d", "Time-to-decide"]
                ].map(([value, label]) => (
                  <div
                    key={label}
                    style={{
                      background: "var(--bg)",
                      border: "1px solid var(--hairline)",
                      borderRadius: 6,
                      padding: "10px 12px"
                    }}
                  >
                    <div
                      className="mono"
                      style={{
                        fontSize: 9.5,
                        letterSpacing: "0.06em",
                        color: "var(--muted)",
                        textTransform: "uppercase"
                      }}
                    >
                      {label}
                    </div>
                    <div style={{ fontSize: 18, fontWeight: 600, marginTop: 2, letterSpacing: "-0.02em" }}>
                      {value}
                    </div>
                  </div>
                ))}
              </div>
              <div
                style={{
                  background: "var(--bg)",
                  border: "1px solid var(--hairline)",
                  borderRadius: 6,
                  padding: 12
                }}
              >
                <div
                  className="mono"
                  style={{
                    fontSize: 9.5,
                    letterSpacing: "0.06em",
                    color: "var(--muted)",
                    textTransform: "uppercase",
                    marginBottom: 8
                  }}
                >
                  Confidence by dimension
                </div>
                <div className="conf-stacked">
                  {[
                    ["LO", 95],
                    ["Content", 96],
                    ["Hours", 92],
                    ["Assess", 90]
                  ].map(([label, value]) => (
                    <div key={String(label)} className="row">
                      <span className="label">{label}</span>
                      <div className="bar">
                        <i style={{ width: `${value as number}%` }} />
                      </div>
                      <span className="val">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="copy">
            <div className="eyebrow" style={{ marginBottom: 10 }}>
              For institutions
            </div>
            <h2>Reviewers in the loop. Decisions on the record.</h2>
            <p>
              The AI proposes, your committee disposes. Every match arrives with strengths, risks and missing topics;
              every approval generates an exportable record. Your existing process — accelerated, not replaced.
            </p>
            <ul className="check-list">
              <li>Triaged review queue with reviewer SLAs</li>
              <li>Audit-grade decision history (immutable, exportable)</li>
              <li>Integrations with Banner, PeopleSoft, Workday Student</li>
              <li>Partner-to-partner sharing — no duplicated approvals</li>
            </ul>
            <div style={{ marginTop: 24 }}>
              <Link href="/institution" className="btn btn-primary">
                See the reviewer view →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ background: "var(--bg-2)" }}>
        <div className="mkt-section">
          <div className="section-head">
            <div className="eyebrow">Integrations</div>
            <h2>Plug in where your data already lives.</h2>
            <p>
              CreditBridge ships with connectors for the systems exchange offices already operate, so adopting it is a
              matter of configuration — not migration.
            </p>
          </div>
          <div className="feature-grid" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
            {integrations.map(([code, name]) => (
              <div key={name} className="feature-card" style={{ padding: 16, gap: 4 }}>
                <span className="glyph" style={{ fontSize: 10, letterSpacing: "0.04em" }}>
                  {code}
                </span>
                <h3 style={{ fontSize: 14 }}>{name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="mkt-section">
          <div style={{ maxWidth: 880, margin: "0 auto", textAlign: "center" }}>
            <div className="eyebrow" style={{ marginBottom: 16 }}>
              Customer · UTS Exchange Office
            </div>
            <h2 style={{ fontSize: 30, lineHeight: 1.25, letterSpacing: "-0.02em" }}>
              &ldquo;We cut a 12-day average time-to-decision down to 2.3 days, and our committee finally has the
              paper trail they always wanted.&rdquo;
            </h2>
            <div style={{ marginTop: 28, display: "inline-flex", gap: 12, alignItems: "center" }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "var(--ink)",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--mono)",
                  fontSize: 12,
                  fontWeight: 600
                }}
              >
                MT
              </div>
              <div style={{ textAlign: "left" }}>
                <div style={{ fontWeight: 500 }}>Maya Tran</div>
                <div className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                  SR. ASSESSMENT OFFICER · UTS
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="mkt-section">
          <div className="cta-banner">
            <div>
              <h2>Ready to ship credit decisions in days?</h2>
              <p>
                30-minute walkthrough with our solutions team — including a live import of one of your partner
                outlines.
              </p>
            </div>
            <div className="ctas">
              <Link href="/institution" className="btn btn-primary">
                Book a demo →
              </Link>
              <Link href="/student" className="btn btn-ghost">
                Explore the product
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="mkt-footer">
        <div className="inner">
          <div>
            <div
              className="brand"
              style={{ display: "flex", alignItems: "center", gap: 9, fontWeight: 600, fontSize: 15, marginBottom: 14 }}
            >
              <span
                className="mark"
                style={{ width: 22, height: 22, background: "var(--ink)", borderRadius: 5, position: "relative" }}
              />
              CreditBridge
            </div>
            <p className="muted" style={{ fontSize: 13, maxWidth: 320 }}>
              The credit-transfer decision platform. Built with exchange offices in Sydney, Singapore and beyond.
            </p>
          </div>
          <div>
            <h5>Product</h5>
            <ul>
              <li>
                <a>For students</a>
              </li>
              <li>
                <a>For institutions</a>
              </li>
              <li>
                <a>Approval Packs</a>
              </li>
              <li>
                <a>Integrations</a>
              </li>
            </ul>
          </div>
          <div>
            <h5>Company</h5>
            <ul>
              <li>
                <a>About</a>
              </li>
              <li>
                <a>Customers</a>
              </li>
              <li>
                <a>Careers</a>
              </li>
              <li>
                <a>Contact</a>
              </li>
            </ul>
          </div>
          <div>
            <h5>Resources</h5>
            <ul>
              <li>
                <a>Docs</a>
              </li>
              <li>
                <a>API reference</a>
              </li>
              <li>
                <a>Trust &amp; security</a>
              </li>
              <li>
                <a>Changelog</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <span>© 2026 CreditBridge, Inc.</span>
          <span>SOC 2 Type II · GDPR · FERPA</span>
        </div>
      </footer>
    </div>
  );
}
