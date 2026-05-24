import { useState } from "react";
import ReactMarkdown from "react-markdown";

const S = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body { background: #F5F0FF; }

.app {
  font-family: 'Syne', sans-serif;
  background: #F5F0FF;
  min-height: 100vh;
  color: #1A0A2E;
  padding: 52px 24px 100px;
  position: relative;
  overflow-x: hidden;
}

.app::before, .app::after {
  content: '';
  position: fixed;
  width: 420px; height: 420px;
  border-radius: 50%;
  filter: blur(120px);
  z-index: 0; opacity: 0.18;
}
.app::before { background: #9333EA; top: -120px; left: -120px; }
.app::after { background: #C084FC; bottom: -120px; right: -120px; }

.inner { max-width: 820px; margin: 0 auto; position: relative; z-index: 2; }

.hdr { margin-bottom: 60px; }

.hdr-pill {
  display: inline-flex; align-items: center; gap: 7px;
  background: #EDE6FF; border: 1.5px solid #C4A8FF;
  border-radius: 100px; padding: 6px 16px;
  font-family: 'DM Mono', monospace; font-size: 11px;
  color: #6B21A8; letter-spacing: 0.08em; margin-bottom: 28px;
}
.hdr-pill::before {
  content: ''; width: 6px; height: 6px; border-radius: 50%;
  background: #9333EA; animation: pulse 2s ease-in-out infinite;
}
@keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(0.7)} }

.hdr-title {
  font-size: clamp(52px, 10vw, 92px); font-weight: 800;
  line-height: 0.95; letter-spacing: -0.04em; color: #1A0A2E; margin-bottom: 14px;
}
.hdr-title span { color: #9333EA; }

.hdr-sub { font-size: 17px; font-weight: 400; color: #7C6A96; max-width: 520px; line-height: 1.5; }

.badge-row { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 20px; }
.badge {
  font-family: 'DM Mono', monospace; font-size: 11px;
  background: #F3E8FF; border: 1px solid #DDD6FE;
  color: #7E22CE; padding: 5px 12px; border-radius: 100px;
  letter-spacing: 0.05em;
}

.card {
  background: rgba(255,255,255,0.85);
  backdrop-filter: blur(18px);
  border: 1.5px solid #E2D5F8;
  border-radius: 18px; margin-bottom: 22px; overflow: hidden;
  transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s;
}
.card:hover { transform: translateY(-3px); box-shadow: 0 20px 50px rgba(147,51,234,0.1); }
.card:focus-within { border-color: #9333EA; box-shadow: 0 0 0 4px rgba(147,51,234,0.08); }

.card-head {
  padding: 20px 28px 16px;
  border-bottom: 1.5px solid #F0E8FF;
  display: flex; align-items: center; justify-content: space-between;
  background: rgba(253,250,255,0.95);
}
.card-head-left { display: flex; align-items: center; gap: 14px; }
.card-num {
  font-family: 'DM Mono', monospace; font-size: 11px; font-weight: 500;
  color: #9333EA; background: #F3E8FF; border: 1.5px solid #DDD6FE;
  border-radius: 8px; padding: 4px 10px; letter-spacing: 0.06em;
}
.card-title { font-size: 20px; font-weight: 700; color: #1A0A2E; letter-spacing: -0.02em; }
.card-tag {
  font-family: 'DM Mono', monospace; font-size: 10px;
  background: #DCFCE7; border: 1px solid #86EFAC;
  color: #166534; padding: 3px 10px; border-radius: 100px; letter-spacing: 0.05em;
}

.card-body { padding: 24px 28px 28px; }

.row { display: flex; gap: 12px; align-items: stretch; }

.inp {
  flex: 1; background: rgba(255,255,255,0.8);
  border: 1.5px solid #E2D5F8; border-radius: 10px;
  padding: 14px 18px; font-family: 'DM Mono', monospace;
  font-size: 14px; color: #1A0A2E; outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.inp::placeholder { color: #C4B5D8; }
.inp:focus { border-color: #9333EA; box-shadow: 0 0 0 3px rgba(147,51,234,0.1); background: #fff; }

.ta {
  width: 100%; background: rgba(255,255,255,0.8);
  border: 1.5px solid #E2D5F8; border-radius: 10px;
  padding: 14px 18px; font-family: 'DM Mono', monospace;
  font-size: 13px; color: #1A0A2E; outline: none;
  resize: vertical; min-height: 130px; line-height: 1.8;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.ta::placeholder { color: #C4B5D8; line-height: 1.9; }
.ta:focus { border-color: #9333EA; box-shadow: 0 0 0 3px rgba(147,51,234,0.1); background: #fff; }

.hint { font-family: 'DM Mono', monospace; font-size: 11px; color: #A78BC4; margin-top: 8px; letter-spacing: 0.03em; }

.btn {
  display: inline-flex; align-items: center; gap: 8px;
  background: linear-gradient(135deg, #9333EA, #7E22CE);
  border: none; border-radius: 10px; padding: 14px 26px;
  font-family: 'Syne', sans-serif; font-size: 15px; font-weight: 700;
  color: #fff; cursor: pointer; white-space: nowrap;
  transition: all 0.2s ease; letter-spacing: -0.01em;
}
.btn:hover { transform: translateY(-1px); box-shadow: 0 10px 30px rgba(147,51,234,0.28); }
.btn:active { transform: scale(0.98); }
.btn:disabled { background: #E9E0F8; color: #B09CC8; cursor: not-allowed; box-shadow: none; transform: none; }

.btn-row { margin-top: 16px; display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }

.btn-sm {
  display: inline-flex; align-items: center; gap: 6px;
  background: transparent; border: 1.5px solid #DDD6FE;
  border-radius: 8px; padding: 10px 16px;
  font-family: 'DM Mono', monospace; font-size: 12px;
  color: #7E22CE; cursor: pointer; transition: all 0.15s;
}
.btn-sm:hover { background: #F3E8FF; border-color: #C4A8FF; }

.fetch-status {
  display: flex; align-items: center; gap: 8px; margin-top: 12px;
  font-family: 'DM Mono', monospace; font-size: 12px; color: #7E22CE;
  background: #F3E8FF; border: 1px solid #DDD6FE;
  border-radius: 8px; padding: 10px 14px;
}
.fetch-status::before {
  content: ''; width: 6px; height: 6px; border-radius: 50%;
  background: #9333EA; flex-shrink: 0;
  animation: pulse 1s ease-in-out infinite;
}

.out {
  margin-top: 18px; background: rgba(255,255,255,0.7);
  border: 1.5px solid #E2D5F8; border-radius: 12px;
  min-height: 180px; overflow: hidden;
}
.out-bar {
  display: flex; align-items: center; justify-content: space-between;
  padding: 10px 16px; border-bottom: 1.5px solid #EDE6FF;
  background: rgba(248,243,255,0.9);
}
.out-label {
  font-family: 'DM Mono', monospace; font-size: 11px; font-weight: 500;
  letter-spacing: 0.1em; color: #9333EA; text-transform: uppercase;
}
.out-actions { display: flex; align-items: center; gap: 8px; }

.icon-btn {
  border: 1px solid #DDD6FE; background: #F3E8FF; color: #7E22CE;
  padding: 5px 10px; border-radius: 7px; cursor: pointer;
  font-size: 11px; font-family: 'DM Mono', monospace;
  transition: 0.15s; display: inline-flex; align-items: center; gap: 5px;
}
.icon-btn:hover { background: #EDE6FF; border-color: #C4A8FF; }

.out-dot { width: 7px; height: 7px; border-radius: 50%; background: #DDD6FE; }
.out-dot.on { background: #9333EA; box-shadow: 0 0 6px rgba(147,51,234,0.5); }

.out-inner { padding: 20px 22px; }

.empty {
  display: flex; align-items: center; justify-content: center;
  min-height: 130px; font-family: 'DM Mono', monospace;
  font-size: 12px; color: #D8CCEC; letter-spacing: 0.12em; text-transform: uppercase;
}

.loader { display: flex; align-items: center; gap: 10px; padding: 18px 22px; }
.ldots { display: flex; gap: 5px; }
.ldots i {
  width: 6px; height: 6px; border-radius: 50%; background: #C084FC;
  animation: ldot 1.2s ease-in-out infinite; display: block;
}
.ldots i:nth-child(2) { animation-delay: 0.2s; }
.ldots i:nth-child(3) { animation-delay: 0.4s; }
@keyframes ldot { 0%,100%{opacity:0.2;transform:scale(0.7)} 50%{opacity:1;transform:scale(1)} }
.loader-txt { font-family: 'DM Mono', monospace; font-size: 12px; color: #A78BC4; letter-spacing: 0.08em; }
.loader-step { font-family: 'DM Mono', monospace; font-size: 11px; color: #C084FC; margin-left: 4px; }

.md h1 { font-family: 'Syne',sans-serif; font-size: 22px; font-weight: 800; color: #1A0A2E; margin: 0 0 14px; border-bottom: 2px solid #EDE6FF; padding-bottom: 10px; }
.md h2 { font-family: 'Syne',sans-serif; font-size: 17px; font-weight: 700; color: #3B0764; margin: 18px 0 8px; }
.md h3 { font-family: 'DM Mono',monospace; font-size: 12px; font-weight: 500; color: #9333EA; text-transform: uppercase; letter-spacing: 0.08em; margin: 14px 0 6px; }
.md p { font-size: 15px; line-height: 1.8; color: #5B4B72; margin-bottom: 10px; }
.md ul, .md ol { padding-left: 20px; margin-bottom: 10px; }
.md li { font-size: 15px; line-height: 1.8; color: #5B4B72; margin-bottom: 4px; }
.md code { font-family: 'DM Mono',monospace; font-size: 12px; background: #F3E8FF; border: 1px solid #DDD6FE; padding: 2px 7px; border-radius: 4px; color: #7E22CE; }
.md pre { background: #1A0A2E; border-radius: 8px; padding: 16px; margin: 10px 0; overflow-x: auto; }
.md pre code { background: none; border: none; padding: 0; color: #DDD6FE; }
.md strong { color: #3B0764; font-weight: 700; }
.md blockquote { border-left: 3px solid #C084FC; padding-left: 16px; margin: 10px 0; color: #9B7EC8; font-style: italic; }

.footer { margin-top: 50px; text-align: center; color: #9B7EC8; font-size: 14px; }

.toast {
  position: fixed; bottom: 28px; right: 28px; z-index: 999;
  background: #1A0A2E; color: #DDD6FE;
  font-family: 'DM Mono', monospace; font-size: 13px;
  padding: 12px 20px; border-radius: 10px;
  border: 1px solid #4C1D95;
  animation: toastin 0.2s ease;
}
@keyframes toastin { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
`;

// ── helpers ──────────────────────────────────────────────────────────
function githubHeaders() {
  return { Accept: "application/vnd.github+json" };
}

async function fetchRepoContext(repoUrl) {
  const parts = repoUrl.replace("https://", "").replace("http://", "").split("/");
  const owner = parts[1] || parts[0];
  const repo  = parts[2] || parts[1];
  if (!owner || !repo) throw new Error("Invalid GitHub URL");

  const steps = [];

  // README
  let readme = "";
  try {
    const r = await fetch(`https://raw.githubusercontent.com/${owner}/${repo}/main/README.md`);
    if (r.ok) { readme = await r.text(); steps.push("README fetched"); }
    else {
      const r2 = await fetch(`https://raw.githubusercontent.com/${owner}/${repo}/master/README.md`);
      if (r2.ok) { readme = await r2.text(); steps.push("README fetched"); }
    }
  } catch {}

  // repo metadata + language
  let meta = {};
  try {
    const r = await fetch(`https://api.github.com/repos/${owner}/${repo}`, { headers: githubHeaders() });
    if (r.ok) { meta = await r.json(); steps.push("Repo metadata fetched"); }
  } catch {}

  // recent commits
  let commits = [];
  try {
    const r = await fetch(`https://api.github.com/repos/${owner}/${repo}/commits?per_page=10`, { headers: githubHeaders() });
    if (r.ok) { commits = await r.json(); steps.push("Recent commits fetched"); }
  } catch {}

  // top-level file tree
  let tree = [];
  try {
    const r = await fetch(`https://api.github.com/repos/${owner}/${repo}/git/trees/HEAD?recursive=0`, { headers: githubHeaders() });
    if (r.ok) { const d = await r.json(); tree = (d.tree || []).slice(0, 40).map(f => f.path); steps.push("File tree fetched"); }
  } catch {}

  return { owner, repo, readme, meta, commits, tree, steps };
}

async function fetchPRContext(prUrl) {
  // accepts: https://github.com/owner/repo/pull/123
  const m = prUrl.match(/github\.com\/([^/]+)\/([^/]+)\/pull\/(\d+)/);
  if (!m) throw new Error("Invalid GitHub PR URL");
  const [, owner, repo, num] = m;

  const headers = { ...githubHeaders(), Accept: "application/vnd.github.diff" };

  const [prRes, diffRes, commentsRes] = await Promise.all([
    fetch(`https://api.github.com/repos/${owner}/${repo}/pulls/${num}`, { headers: githubHeaders() }),
    fetch(`https://api.github.com/repos/${owner}/${repo}/pulls/${num}`, { headers }),
    fetch(`https://api.github.com/repos/${owner}/${repo}/pulls/${num}/commits?per_page=20`, { headers: githubHeaders() }),
  ]);

  const pr   = prRes.ok   ? await prRes.json()     : {};
  const diff = diffRes.ok ? await diffRes.text()    : "";
  const commitList = commentsRes.ok ? await commentsRes.json() : [];

  return { owner, repo, num, pr, diff: diff.slice(0, 6000), commitList };
}

function downloadMd(content, filename) {
  const blob = new Blob([content], { type: "text/markdown" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
}

// ── UI helpers ───────────────────────────────────────────────────────
function Loader({ step }) {
  return (
    <div className="loader">
      <div className="ldots"><i /><i /><i /></div>
      <span className="loader-txt">Generating</span>
      {step && <span className="loader-step">— {step}</span>}
    </div>
  );
}

function Out({ content, label, loading, loadStep, filename }) {
  const [toastMsg, setToastMsg] = useState("");

  const copy = () => {
    navigator.clipboard.writeText(content);
    setToastMsg("Copied!"); setTimeout(() => setToastMsg(""), 1800);
  };

  const download = () => {
    downloadMd(content, filename || "output.md");
    setToastMsg("Downloaded!"); setTimeout(() => setToastMsg(""), 1800);
  };

  return (
    <>
      <div className="out">
        <div className="out-bar">
          <span className="out-label">{label}</span>
          <div className="out-actions">
            {content && <>
              <button className="icon-btn" onClick={copy}>⎘ Copy</button>
              <button className="icon-btn" onClick={download}>↓ .md</button>
            </>}
            <span className={`out-dot${content ? " on" : ""}`} />
          </div>
        </div>
        {loading
          ? <Loader step={loadStep} />
          : content
            ? <div className="out-inner md"><ReactMarkdown>{content}</ReactMarkdown></div>
            : <div className="empty">— awaiting input —</div>}
      </div>
      {toastMsg && <div className="toast">{toastMsg}</div>}
    </>
  );
}

// ── App ───────────────────────────────────────────────────────────────
export default function App() {
  // Docs
  const [repoUrl,     setRepoUrl]     = useState("");
  const [docs,        setDocs]        = useState("");
  const [docsLoading, setDocsLoading] = useState(false);
  const [docsStep,    setDocsStep]    = useState("");
  const [fetchInfo,   setFetchInfo]   = useState("");

  // Changelog — supports manual text OR PR URL
  const [prMode,         setPrMode]         = useState(false);
  const [changes,        setChanges]        = useState("");
  const [changelog,      setChangelog]      = useState("");
  const [changeLoading,  setChangeLoading]  = useState(false);
  const [changeStep,     setChangeStep]     = useState("");

  // Code
  const [codeInput,    setCodeInput]    = useState("");
  const [explanation,  setExplanation]  = useState("");
  const [codeLoading,  setCodeLoading]  = useState(false);

  const callAI = async (prompt) => {
    const r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
      }),
    });
    const d = await r.json();
    if (!d.choices) throw new Error("API Error");
    return d.choices[0].message.content;
  };

  // ── Generate Docs ──────────────────────────────────────────────────
  const generateDocs = async () => {
    if (!repoUrl) return alert("Please enter a GitHub URL");
    setDocsLoading(true); setDocs(""); setFetchInfo("");
    try {
      setDocsStep("Connecting to GitHub...");
      const ctx = await fetchRepoContext(repoUrl);
      setFetchInfo(`Fetched: ${ctx.steps.join(" · ")}`);

      const commitSummary = ctx.commits.slice(0, 8)
        .map(c => `- ${c.commit?.message?.split("\n")[0]}`)
        .join("\n");

      const prompt = `You are an expert AI documentation agent.

You have automatically fetched the following data from the GitHub repository "${ctx.owner}/${ctx.repo}":

REPOSITORY METADATA:
- Name: ${ctx.meta.full_name || ctx.repo}
- Description: ${ctx.meta.description || "N/A"}
- Language: ${ctx.meta.language || "N/A"}
- Stars: ${ctx.meta.stargazers_count ?? "N/A"}
- Open Issues: ${ctx.meta.open_issues_count ?? "N/A"}

FILE TREE (top-level):
${ctx.tree.join("\n") || "N/A"}

RECENT COMMITS:
${commitSummary || "N/A"}

README CONTENT:
${ctx.readme || "No README found."}

Generate comprehensive professional documentation with these sections:
# Project Overview
# Tech Stack
# Key Features
# Installation & Setup
# API Reference
# Folder Structure
# Contribution Guide
# Beginner-Friendly Summary`;

      setDocsStep("AI is writing documentation...");
      setDocs(await callAI(prompt));
    } catch (e) {
      setDocs(`Error: ${e.message}`);
    }
    setDocsLoading(false); setDocsStep("");
  };

  // ── Generate Changelog ─────────────────────────────────────────────
  const generateChangelog = async () => {
    if (!changes) return alert("Please enter changes or a PR URL");
    setChangeLoading(true); setChangelog("");

    try {
      let prompt = "";

      if (prMode && changes.includes("github.com") && changes.includes("/pull/")) {
        setChangeStep("Fetching PR from GitHub...");
        const ctx = await fetchPRContext(changes.trim());

        prompt = `You are an AI changelog agent. You have automatically fetched PR #${ctx.num} from ${ctx.owner}/${ctx.repo}.

PR TITLE: ${ctx.pr.title || "N/A"}
PR BODY: ${ctx.pr.body || "No description"}
PR STATE: ${ctx.pr.state || "N/A"}
COMMITS IN THIS PR:
${ctx.commitList.map(c => `- ${c.commit?.message?.split("\n")[0]}`).join("\n") || "N/A"}

DIFF (first 6000 chars):
${ctx.diff || "No diff available"}

Generate a professional, developer-facing changelog entry with:
- Version suggestion
- Summary of changes
- Breaking changes (if any)
- Bug fixes
- New features
- Files changed
Format in clean markdown.`;

      } else {
        setChangeStep("Processing changes...");
        prompt = `Generate a professional, developer-facing software release changelog.

Changes provided:
${changes}

Include:
- Suggested version bump (semver)
- Summary
- New Features
- Bug Fixes
- Breaking Changes (if any)
- Upgrade notes

Format in clean markdown.`;
      }

      setChangeStep("AI is writing changelog...");
      setChangelog(await callAI(prompt));
    } catch (e) {
      setChangelog(`Error: ${e.message}`);
    }
    setChangeLoading(false); setChangeStep("");
  };

  // ── Explain Code ───────────────────────────────────────────────────
  const explainCode = async () => {
    if (!codeInput) return alert("Please paste code");
    setCodeLoading(true); setExplanation("");
    try {
      setExplanation(await callAI(`You are an expert code documentation agent.

Analyze and document this code thoroughly:

CODE:
${codeInput}

Generate:
# What This Code Does
# Line-by-Line Breakdown
# Key Functions & Parameters
# Input / Output Behavior
# Potential Edge Cases
# Suggested Improvements

Write in beginner-friendly language with technical accuracy.`));
    } catch { setExplanation("Something went wrong."); }
    setCodeLoading(false);
  };

  return (
    <>
      <style>{S}</style>
      <div className="app">
        <div className="inner">

          {/* HEADER */}
          <div className="hdr">
            <div className="hdr-pill">AI Documentation Agent</div>
            <h1 className="hdr-title">Docu<span>Mind</span></h1>
            <p className="hdr-sub">
              An AI agent that automatically fetches your codebase, PRs, and commits — then generates living documentation instantly.
            </p>
            <div className="badge-row">
              <span className="badge">GitHub API</span>
              <span className="badge">PR Auto-fetch</span>
              <span className="badge">Commit Analysis</span>
              <span className="badge">Export .md</span>
              <span className="badge">Code Intelligence</span>
            </div>
          </div>

          {/* 01 — REPO DOCS */}
          <div className="card">
            <div className="card-head">
              <div className="card-head-left">
                <span className="card-num">01</span>
                <span className="card-title">Repository Documentation Agent</span>
              </div>
              <span className="card-tag">AUTO-FETCH</span>
            </div>
            <div className="card-body">
              <div className="row">
                <input
                  className="inp"
                  type="text"
                  placeholder="https://github.com/owner/repository"
                  value={repoUrl}
                  onChange={e => setRepoUrl(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && generateDocs()}
                />
                <button className="btn" onClick={generateDocs} disabled={docsLoading}>
                  {docsLoading ? "Fetching..." : "Generate →"}
                </button>
              </div>
              <p className="hint">↑ Paste any public GitHub repo — the agent fetches README, file tree, commits & metadata automatically</p>
              {fetchInfo && <div className="fetch-status">{fetchInfo}</div>}
              <Out content={docs} label="Documentation" loading={docsLoading} loadStep={docsStep} filename="documentation.md" />
            </div>
          </div>

          {/* 02 — CHANGELOG */}
          <div className="card">
            <div className="card-head">
              <div className="card-head-left">
                <span className="card-num">02</span>
                <span className="card-title">Changelog Generator</span>
              </div>
              <span className="card-tag">{prMode ? "PR AUTO-FETCH" : "MANUAL"}</span>
            </div>
            <div className="card-body">
              <div className="btn-row" style={{ marginTop: 0, marginBottom: 14 }}>
                <button
                  className="btn-sm"
                  style={{ background: !prMode ? "#F3E8FF" : "transparent", borderColor: !prMode ? "#C4A8FF" : "#DDD6FE" }}
                  onClick={() => setPrMode(false)}
                >
                  ✎ Manual Input
                </button>
                <button
                  className="btn-sm"
                  style={{ background: prMode ? "#F3E8FF" : "transparent", borderColor: prMode ? "#C4A8FF" : "#DDD6FE" }}
                  onClick={() => setPrMode(true)}
                >
                  ⬡ GitHub PR URL
                </button>
              </div>

              {prMode ? (
                <>
                  <input
                    className="inp"
                    style={{ width: "100%" }}
                    type="text"
                    placeholder="https://github.com/owner/repo/pull/42"
                    value={changes}
                    onChange={e => setChanges(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && generateChangelog()}
                  />
                  <p className="hint">↑ Agent fetches PR title, description, commits and diff automatically</p>
                </>
              ) : (
                <>
                  <textarea
                    className="ta"
                    placeholder={`— Added JWT authentication\n— Fixed dashboard rendering bug\n— Improved API response time by 40%\n— Refactored database connection pooling`}
                    value={changes}
                    onChange={e => setChanges(e.target.value)}
                  />
                  <p className="hint">↑ Describe what changed — or switch to PR mode to auto-fetch from GitHub</p>
                </>
              )}

              <div className="btn-row">
                <button className="btn" onClick={generateChangelog} disabled={changeLoading}>
                  {changeLoading ? "Fetching..." : "Generate Changelog →"}
                </button>
              </div>
              <Out content={changelog} label="Release Notes" loading={changeLoading} loadStep={changeStep} filename="changelog.md" />
            </div>
          </div>

          {/* 03 — CODE EXPLAINER */}
          <div className="card">
            <div className="card-head">
              <div className="card-head-left">
                <span className="card-num">03</span>
                <span className="card-title">Code Intelligence</span>
              </div>
              <span className="card-tag">AI ANALYSIS</span>
            </div>
            <div className="card-body">
              <textarea
                className="ta"
                placeholder={`// Paste any code — function, class, module, config...\nfunction authenticate(token) {\n  return jwt.verify(token, process.env.SECRET);\n}`}
                value={codeInput}
                onChange={e => setCodeInput(e.target.value)}
                style={{ minHeight: 160, fontFamily: "'DM Mono', monospace", fontSize: 13 }}
              />
              <p className="hint">↑ Paste any function, class, or file — agent generates structured documentation</p>
              <div className="btn-row">
                <button className="btn" onClick={explainCode} disabled={codeLoading}>
                  {codeLoading ? "Analyzing..." : "Analyze & Document →"}
                </button>
              </div>
              <Out content={explanation} label="Code Documentation" loading={codeLoading} filename="code-explanation.md" />
            </div>
          </div>

          <div className="footer">Built with React + OpenRouter AI · DocuMind Agent</div>
        </div>
      </div>
    </>
  );
}