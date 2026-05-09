"use client";

import Link from "next/link";
import { ArrowRight, BookOpenCheck, GraduationCap, ListChecks, Search } from "lucide-react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

const hostUniversities = ["NTU Singapore", "NUS"];

export default function StudentDashboardPage() {
  const homeSubjects = useQuery(api.subjects.list, { university: "UTS" });

  if (homeSubjects === undefined) {
    return (
      <main className="page">
        <div className="page-narrow stack-lg">
          <p className="muted">Loading…</p>
        </div>
      </main>
    );
  }

  if (homeSubjects.length === 0) {
    return (
      <main className="page">
        <div className="page-narrow stack-lg">
          <section className="panel stack">
            <p className="eyebrow">Student workspace</p>
            <h1>No home subjects available yet.</h1>
            <p className="muted">
              Run <code>npm run seed</code> or upload a UTS subject outline from the institution dashboard to enable
              student search.
            </p>
            <div className="button-row">
              <Link className="button button-primary" href="/institution/upload">
                Upload a subject outline
              </Link>
            </div>
          </section>
        </div>
      </main>
    );
  }

  const defaultSubject = homeSubjects.find((s) => s.code === "31253") ?? homeSubjects[0];

  return (
    <main className="page">
      <div className="page-narrow dashboard-grid">
        <aside className="panel stack">
          <div>
            <p className="eyebrow">Student workspace</p>
            <h1>Find a host subject with a defensible credit case.</h1>
            <p className="muted">
              Select a known home subject or describe completed study and interests. The demo path uses UTS Machine
              Learning against NTU and NUS subjects.
            </p>
          </div>
          <div className="segmented" aria-label="Search modes">
            <div className="segment" aria-current="true">
              <BookOpenCheck aria-hidden="true" size={20} />
              <strong>Known home subject</strong>
              <span className="muted">Find likely overseas equivalents.</span>
            </div>
            <div className="segment">
              <ListChecks aria-hidden="true" size={20} />
              <strong>Completed subjects</strong>
              <span className="muted">Discover suitable host options.</span>
            </div>
          </div>
        </aside>

        <section className="panel stack-lg">
          <div>
            <p className="eyebrow">Mode A</p>
            <h2>Search by home subject</h2>
          </div>
          <form className="form-grid" action="/student/search">
            <div className="field-row">
              <div className="field" style={{ flex: "1 1 260px" }}>
                <label htmlFor="homeSubject">Home subject</label>
                <select id="homeSubject" name="homeSubject" defaultValue={defaultSubject?._id}>
                  {homeSubjects.map((subject) => (
                    <option value={subject._id} key={subject._id}>
                      {subject.code} · {subject.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field" style={{ flex: "1 1 220px" }}>
                <label htmlFor="hostUniversity">Exchange university</label>
                <select id="hostUniversity" name="hostUniversity" defaultValue="NTU Singapore">
                  {hostUniversities.map((university) => (
                    <option value={university} key={university}>
                      {university}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <button className="button button-primary" type="submit">
              <Search aria-hidden="true" size={17} />
              Rank host subjects
            </button>
          </form>

          <div className="panel panel-flush">
            <div className="subject-list" style={{ padding: "8px 20px" }}>
              {homeSubjects.map((subject) => (
                <div className="subject-row" key={subject._id}>
                  <div>
                    <h3>{subject.title}</h3>
                    <p className="subject-meta">
                      {subject.code} · {subject.credit_points ?? "Unknown"} credit points · {subject.level}
                    </p>
                  </div>
                  <GraduationCap aria-hidden="true" size={18} />
                </div>
              ))}
            </div>
          </div>

          <section className="panel" style={{ boxShadow: "none" }}>
            <p className="eyebrow">Mode B preview</p>
            <h2>Completed study + interests</h2>
            <div className="field-row">
              <div className="field" style={{ flex: "1 1 260px" }}>
                <label htmlFor="completed">Completed subjects</label>
                <input id="completed" value="Programming 2, Linear Algebra, Databases" readOnly />
              </div>
              <div className="field" style={{ flex: "1 1 220px" }}>
                <label htmlFor="interests">Interests</label>
                <input id="interests" value="Applied ML, fintech, responsible AI" readOnly />
              </div>
            </div>
            <Link className="button button-secondary" href="/student/search">
              View recommendation sample
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </section>
        </section>
      </div>
    </main>
  );
}
