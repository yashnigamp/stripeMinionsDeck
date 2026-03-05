import { useState } from "react";

const layers = [
  {
    id: 1,
    code: "P1",
    title: "Entry Points & Orchestration",
    subtitle: "Jira · MS Teams · CI/CD Triggers · ServiceNow",
    color: "#00A8E0",
    bg: "rgba(0,168,224,0.07)",
    border: "rgba(0,168,224,0.3)",
    icon: "⚡",
    summary: "All Packet runs originate from an entry point familiar to AT&T engineers. The most natural is Microsoft Teams — an engineer tags @Packets with a task description. The orchestrator reads the entire thread, linked Jira tickets, ServiceNow incidents, and prior discussion — all of it becomes context before the agent touches a single file.",
    details: [
      {
        label: "Teams-first UX",
        desc: "AT&T engineers already live in Microsoft Teams. @Packets integrates natively — tag the bot, describe the task in plain English. The orchestrator reads the full thread context: incident notes, architecture links, API specs, prior discussion."
      },
      {
        label: "ServiceNow incident triggers",
        desc: "When a P1/P2 network incident is detected, ServiceNow auto-creates a Packet task with one-click 'Fix with Packets' button. For known failure patterns in BSS/OSS systems, this is fully automated — no engineer initiates it."
      },
      {
        label: "Jira & Rally integration",
        desc: "Packets reads the full Jira ticket on invocation — acceptance criteria, linked epics, attached logs, QA notes. Engineers don't re-describe context; the orchestrator extracts it deterministically from existing project management tooling."
      },
      {
        label: "Deterministic pre-fetch (zero LLM tokens)",
        desc: "Before the agent starts, the orchestrator scans for links, fetches Confluence docs, pulls SonarQube reports, queries AT&T's internal code graph — all deterministically. The agent wakes up with rich, relevant context already loaded. No token waste on discovery."
      }
    ],
    architecture: "Engineer → Teams/@Packets → Orchestrator → [Deterministic pre-fetch: Jira, Confluence, ServiceNow] → Agent"
  },
  {
    id: 2,
    code: "P2",
    title: "Context Hydration (AT&T Nexus / MCP)",
    subtitle: "300+ tools · Telecom domain APIs · Curated subsets per squad",
    color: "#FF7900",
    bg: "rgba(255,121,0,0.07)",
    border: "rgba(255,121,0,0.3)",
    icon: "🧠",
    summary: "AT&T Nexus — the central MCP server — exposes 300+ tools spanning BSS/OSS platforms, network APIs, legacy mainframe connectors, and SaaS tooling. Packets agents never see all 300. Each task type gets a curated 15-20 tool subset. Surgical context, not a firehose.",
    details: [
      {
        label: "AT&T Nexus MCP Server",
        desc: "One central MCP server with tool coverage across: ARIA, AOTS, Granite, Remedy, internal network provisioning APIs, 5G core management APIs, billing platform connectors, and SaaS tools like Dynatrace, Splunk, and Artifactory."
      },
      {
        label: "Curated subsets by domain squad",
        desc: "Network engineers get network tools. BSS engineers get billing/CRM tools. Giving every agent all 300 tools wastes context window tokens on irrelevant capabilities. Squad-specific curation makes the agent surgical and precise."
      },
      {
        label: "Legacy system bridging",
        desc: "AT&T's codebase includes decades-old mainframe COBOL, Java EE, and proprietary telecom protocols. Nexus includes MCP wrappers for legacy systems so Packets agents can read and interact with them without direct access — critical for BSS modernization work."
      },
      {
        label: "AT&T code graph (internal Sourcegraph equivalent)",
        desc: "AT&T's monorepo spans millions of lines across telecom stacks the LLM has never seen in training data. An internal code graph tool in Nexus lets Packets navigate this at scale — find call chains, locate API contracts, understand service dependencies — without hallucinating file paths."
      }
    ],
    architecture: "Orchestrator → AT&T Nexus MCP → [Curated 15 tools/squad] → Agent context window"
  },
  {
    id: 3,
    code: "P3",
    title: "Devbox Isolation & Sandboxing",
    subtitle: "Isolated VMs · No prod network access · Pre-warmed with AT&T toolchain",
    color: "#4CAF50",
    bg: "rgba(76,175,80,0.07)",
    border: "rgba(76,175,80,0.3)",
    icon: "🔒",
    summary: "Every Packet gets its own isolated VM — identical to what AT&T's human engineers use on their dev environments. Pre-warmed with the internal Maven/Gradle build toolchain, internal NPM registry, and AT&T's proprietary test frameworks. Spins up in ~15 seconds. Zero production network access.",
    details: [
      {
        label: "Isolation IS the compliance model",
        desc: "AT&T operates under CPNI regulations, FCC compliance, and GDPR for international subs. Devbox isolation enforces this automatically — no production network access, no customer data exposure, no audit risk. Security through architecture, not through manual controls."
      },
      {
        label: "Pre-loaded AT&T toolchain",
        desc: "Devboxes come pre-warmed with: internal Maven/Gradle plugins, AT&T's private NPM registry, SonarQube scanner, checkstyle configs, internal Nexus artifact repository, and AT&T's standard Docker base images. No setup time; agents start working immediately."
      },
      {
        label: "True parallelism at AT&T scale",
        desc: "Spin up 10-20 Packet agents simultaneously on independent devboxes — zero git conflicts, zero shared state. For large modernization sprints (e.g., Java 8 → 21 migration across hundreds of microservices), this is transformative. Work that took quarters could take weeks."
      },
      {
        label: "Air-gap from AT&T network infrastructure",
        desc: "Network management systems (AOTS, ARIA, 5G core dashboards) are completely unreachable from Packet devboxes. An agent cannot accidentally provision circuits, modify routing tables, or touch live network configuration. The sandbox guarantees this, not a permission list."
      }
    ],
    architecture: "Task → VM Pool → [Pre-warmed: AT&T toolchain, internal registry] → Agent runtime (no prod, no network infra)"
  },
  {
    id: 4,
    code: "P4",
    title: "Hybrid LLM + Deterministic Architecture",
    subtitle: "Creative LLM steps · Hardcoded compliance gates · AT&T coding standards",
    color: "#FF7900",
    bg: "rgba(255,121,0,0.06)",
    border: "rgba(255,121,0,0.25)",
    icon: "⚙️",
    summary: "The agent core is built on an open-source coding agent (e.g., Goose or OpenHands). The differentiator: purely agentic systems skip steps. Packets interleaves LLM creativity with deterministic, hardcoded compliance and quality gates that the agent cannot bypass — critical in a regulated telecom environment.",
    details: [
      {
        label: "The hybrid pipeline",
        desc: "LLM writes code (creative) → GATE: SonarQube scan (hardcoded) → LLM fixes issues (creative) → GATE: AT&T checkstyle lint (hardcoded) → GATE: security scan (hardcoded) → LLM continues. The agent cannot skip gates. They are baked into the pipeline."
      },
      {
        label: "AT&T conditional rule files",
        desc: "AT&T's codebase has domain-specific rules: BSS systems have different standards than network automation or 5G core code. Rules are injected conditionally per directory/squad. A Packets agent working on billing code gets billing rules only — no context waste from irrelevant standards."
      },
      {
        label: "CPNI & security compliance gates",
        desc: "AT&T handles Customer Proprietary Network Information (CPNI). Hardcoded gates scan generated code for PII logging patterns, insecure data handling, and non-compliant API call patterns before any code can be committed. This is non-negotiable and cannot be 'forgotten' by an LLM."
      },
      {
        label: "Why not fully agentic",
        desc: "A purely LLM-driven agent occasionally forgets to run security scans, skips linting, or takes shortcuts under complex reasoning chains. At AT&T's scale and regulatory exposure, even a 1% failure rate on compliance gates is unacceptable. Deterministic gates make these failure rates structurally zero."
      }
    ],
    architecture: "[LLM: write code] → [GATE: SonarQube] → [LLM: fix] → [GATE: Checkstyle] → [GATE: CPNI scan] → [LLM: continue]"
  },
  {
    id: 5,
    code: "P5",
    title: "Three-Tier Testing & Feedback Loop",
    subtitle: "Local lint → Selective CI → Agent self-fix (2 retries max)",
    color: "#E91E63",
    bg: "rgba(233,30,99,0.07)",
    border: "rgba(233,30,99,0.3)",
    icon: "🧪",
    summary: "Shift feedback left: catch defects as early and cheaply as possible. Three tiers of validation, each progressively more expensive. AT&T's test suite covers BSS, OSS, and network automation — selectively running only relevant tests per change is non-negotiable at this scale. Hard 2-retry cap on CI.",
    details: [
      {
        label: "Tier 1 — Local lint & static analysis (<8 seconds)",
        desc: "Heuristics select relevant SonarQube rules and AT&T checkstyle configs for changed files. Runs on every push. Type errors, null-safety violations, CPNI pattern violations — all caught immediately and fed back to the agent before any CI compute is consumed."
      },
      {
        label: "Tier 2 — CI selective test suite",
        desc: "AT&T's test suite spans BSS (billing, CRM, ordering), OSS (network inventory, provisioning), and 5G automation tests. Running all of them per PR would take hours. Selective test mapping runs only tests relevant to changed modules. Many BSS tests include auto-fix scripts that apply without agent involvement."
      },
      {
        label: "Tier 3 — Agent self-fix (max 2 rounds)",
        desc: "Test failure with no auto-fix → error logs fed back to Packet → fix attempt → re-push. Hard cap: two CI rounds maximum. If the agent cannot fix in two attempts, the PR is flagged and surfaced to the engineer. Pragmatic: diminishing returns kick in immediately after round 2."
      },
      {
        label: "The 2-retry cap is a cost & trust decision",
        desc: "Beyond 2 retries, you're burning GPU tokens and CI compute with low probability of success — and potentially drifting further from a clean fix. Escalating to a human at this point is correct: it preserves trust in the system and keeps costs predictable."
      }
    ],
    architecture: "Push → [Local lint <8s] → Pass? → [CI selective: BSS/OSS/5G tests] → Fail? → [Agent retry x2] → Fail? → Engineer"
  },
  {
    id: 6,
    code: "P6",
    title: "PR Creation & Human Review Flow",
    subtitle: "AT&T PR template · CI green · Dual engineer review",
    color: "#9C27B0",
    bg: "rgba(156,39,176,0.07)",
    border: "rgba(156,39,176,0.3)",
    icon: "🔀",
    summary: "Packets creates a branch, pushes to CI, and opens a PR following AT&T's standard template — with auto-populated change impact, test coverage summary, and SonarQube gate status. Engineer reviews, gets a second sign-off, and merges. Standard review flow preserved. Human oversight at the merge layer.",
    details: [
      {
        label: "PR as the unit of output",
        desc: "The deliverable is a clean, CI-green PR following AT&T's change management template — with linked Jira ticket, SonarQube quality gate status, test coverage delta, and a Packets-generated description of what changed and why. Reviewers get all the context upfront."
      },
      {
        label: "Human review preserved intentionally",
        desc: "AT&T's change management processes require engineer sign-off for production changes. Packets fits this model exactly — it writes the code, humans review and approve. Autonomy at the implementation layer; governance at the merge layer. No ITIL process changes needed."
      },
      {
        label: "80% done is transformative leverage",
        desc: "Even when Packets doesn't nail it perfectly, the output is a strong starting point. An engineer spends 20 minutes reviewing and tweaking instead of 4 hours writing. For AT&T's scale — thousands of microservices, ongoing 5G buildout, legacy modernization — this leverage compounds."
      },
      {
        label: "Target throughput",
        desc: "Initial target: 200+ PRs/week fully unattended across BSS modernization, OSS automation, and 5G feature development. Scaling to 500+ once the harness is validated. This is not a productivity tool — at this throughput, it's a production engineering system."
      }
    ],
    architecture: "Packet → [Branch + push + SonarQube gate] → CI green → PR (AT&T template) → Dual engineer review → Merge"
  }
];

const roadmap = [
  { phase: "Phase 1", title: "Pilot — BSS Modernization", duration: "Q3 2025 · 8 weeks", color: "#00A8E0", items: ["Deploy Packets on Java 8→21 migration tasks", "Integrate Teams + Jira entry points", "Build AT&T Nexus MCP with 50 core tools", "Target: 50 PRs/week, 2 squads"] },
  { phase: "Phase 2", title: "Scale — OSS & Network Automation", duration: "Q4 2025 · 12 weeks", color: "#FF7900", items: ["Expand to OSS/network automation teams", "Add ServiceNow incident trigger", "Build selective CI test mapping for 5G suite", "Target: 200 PRs/week, 8 squads"] },
  { phase: "Phase 3", title: "Enterprise — Full AT&T Deployment", duration: "Q1-Q2 2026", color: "#4CAF50", items: ["300+ tool Nexus MCP coverage", "CPNI/compliance gates hardened", "Legacy COBOL/mainframe connectors live", "Target: 500+ PRs/week, org-wide"] },
];

export default function ATTPackets() {
  const [activeLayer, setActiveLayer] = useState(null);
  const [tab, setTab] = useState("overview");

  const active = layers.find(l => l.id === activeLayer);

  return (
    <div style={{
      fontFamily: "'IBM Plex Sans', 'Segoe UI', sans-serif",
      background: "#05080F",
      minHeight: "100vh",
      color: "#CBD5E1",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;600;700&family=IBM+Plex+Mono:wght@400;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #1E293B; border-radius: 2px; }
        .layer-card { cursor: pointer; transition: all 0.2s ease; }
        .layer-card:hover { transform: translateX(5px); }
        .tab-btn { cursor: pointer; transition: all 0.2s; background: none; border: none; font-family: 'IBM Plex Sans', sans-serif; }
        .fade-in { animation: fadeIn 0.3s ease; }
        @keyframes fadeIn { from { opacity:0; transform: translateY(8px); } to { opacity:1; transform: translateY(0); } }
        .glow-blue { box-shadow: 0 0 20px rgba(0,168,224,0.15); }
        .glow-orange { box-shadow: 0 0 20px rgba(255,121,0,0.15); }
      `}</style>

      {/* Top bar */}
      <div style={{ background: "#00A8E0", height: "3px", width: "100%" }} />

      {/* Hero */}
      <div style={{
        background: "linear-gradient(135deg, #05080F 0%, #0A1628 50%, #05080F 100%)",
        borderBottom: "1px solid #0F1F35",
        padding: "40px 48px 32px",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", inset: 0, opacity: 0.03,
          backgroundImage: "linear-gradient(#00A8E0 1px, transparent 1px), linear-gradient(90deg, #00A8E0 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }} />

        <div style={{ position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
            <div style={{
              background: "#00A8E0",
              color: "#fff",
              fontSize: "11px",
              fontWeight: "700",
              padding: "4px 10px",
              borderRadius: "3px",
              letterSpacing: "1.5px",
              fontFamily: "'IBM Plex Mono', monospace"
            }}>AT&T</div>
            <div style={{ color: "#FF7900", fontSize: "11px", letterSpacing: "2.5px", fontFamily: "'IBM Plex Mono', monospace" }}>
              INTERNAL PROPOSAL · CONFIDENTIAL
            </div>
          </div>

          <h1 style={{
            fontSize: "clamp(28px, 5vw, 52px)",
            fontWeight: "700",
            color: "#F1F5F9",
            letterSpacing: "-1px",
            lineHeight: "1.1",
            marginBottom: "12px"
          }}>
            Project <span style={{ color: "#00A8E0" }}>Packets</span>
          </h1>
          <p style={{
            fontSize: "16px",
            color: "#64748B",
            fontWeight: "400",
            marginBottom: "6px"
          }}>
            Unattended AI Coding Agents for AT&T Engineering
          </p>
          <p style={{ fontSize: "13px", color: "#FF7900", fontFamily: "'IBM Plex Mono', monospace" }}>
            500+ pull requests/week · Fully autonomous · Zero human-written boilerplate
          </p>

          <div style={{ display: "flex", gap: "40px", marginTop: "32px", flexWrap: "wrap" }}>
            {[
              { v: "500+", l: "Target PRs/week", c: "#00A8E0" },
              { v: "300+", l: "Nexus MCP Tools", c: "#FF7900" },
              { v: "2x", l: "CI Retry Cap", c: "#4CAF50" },
              { v: "~15s", l: "Devbox Spin-up", c: "#9C27B0" },
              { v: "0", l: "Prod Network Access", c: "#E91E63" },
              { v: "6", l: "Architecture Layers", c: "#00A8E0" },
            ].map(s => (
              <div key={s.l}>
                <div style={{ fontSize: "28px", fontWeight: "700", color: s.c, fontFamily: "'IBM Plex Mono', monospace", lineHeight: 1 }}>{s.v}</div>
                <div style={{ fontSize: "10px", color: "#475569", letterSpacing: "1.2px", marginTop: "4px", textTransform: "uppercase" }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Nav */}
      <div style={{ borderBottom: "1px solid #0F1F35", padding: "0 48px", display: "flex", gap: "0", overflowX: "auto" }}>
        {[
          { id: "overview", label: "Executive Summary" },
          { id: "layers", label: "6-Layer Architecture" },
          { id: "flow", label: "System Flow" },
          { id: "roadmap", label: "Rollout Roadmap" },
          { id: "engineers", label: "Engineering Impact" },
        ].map(t => (
          <button key={t.id} className="tab-btn"
            onClick={() => { setTab(t.id); setActiveLayer(null); }}
            style={{
              borderBottom: tab === t.id ? "2px solid #00A8E0" : "2px solid transparent",
              color: tab === t.id ? "#F1F5F9" : "#475569",
              fontSize: "13px",
              padding: "14px 20px",
              fontWeight: tab === t.id ? "600" : "400",
              whiteSpace: "nowrap"
            }}>
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ padding: "36px 48px", maxWidth: "1280px" }}>

        {/* EXECUTIVE SUMMARY */}
        {tab === "overview" && (
          <div className="fade-in">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "24px" }}>
              <div style={{ background: "#080D18", border: "1px solid #0F1F35", borderRadius: "8px", padding: "28px" }}>
                <div style={{ color: "#00A8E0", fontSize: "10px", fontWeight: "700", letterSpacing: "2px", marginBottom: "16px" }}>THE PROBLEM</div>
                {[
                  "AT&T engineers spend 40-60% of time on boilerplate, migration, and repetitive implementation tasks",
                  "BSS/OSS modernization backlog spans years — Java 8→21, API gateway migrations, legacy COBOL wrappers",
                  "5G feature velocity is constrained by manual coding throughput, not architecture or planning",
                  "Existing AI tools (Copilot, Cursor) are interactive — engineers still write and watch. They don't scale."
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: "10px", marginBottom: "12px" }}>
                    <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#EF4444", marginTop: "6px", flexShrink: 0 }} />
                    <span style={{ fontSize: "13px", color: "#94A3B8", lineHeight: "1.6" }}>{item}</span>
                  </div>
                ))}
              </div>
              <div style={{ background: "#080D18", border: "1px solid #0F1F35", borderRadius: "8px", padding: "28px" }}>
                <div style={{ color: "#FF7900", fontSize: "10px", fontWeight: "700", letterSpacing: "2px", marginBottom: "16px" }}>THE PROPOSAL</div>
                {[
                  "Project Packets: fully unattended AI coding agents that write, lint, test, and PR — no human in the loop until review",
                  "Built on proven open-source agent core (Goose/OpenHands) wrapped in a 6-layer AT&T-specific harness",
                  "Integrates with Teams, Jira, ServiceNow, SonarQube, and AT&T's internal toolchain — zero workflow disruption",
                  "Preserves AT&T's CPNI compliance, change management governance, and dual-engineer review requirements"
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: "10px", marginBottom: "12px" }}>
                    <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#4CAF50", marginTop: "6px", flexShrink: 0 }} />
                    <span style={{ fontSize: "13px", color: "#94A3B8", lineHeight: "1.6" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{
              background: "linear-gradient(135deg, rgba(0,168,224,0.08), rgba(255,121,0,0.06))",
              border: "1px solid rgba(0,168,224,0.25)",
              borderRadius: "8px",
              padding: "28px 32px",
              marginBottom: "24px"
            }}>
              <div style={{ color: "#00A8E0", fontSize: "10px", fontWeight: "700", letterSpacing: "2px", marginBottom: "12px" }}>CORE ARCHITECTURAL INSIGHT</div>
              <p style={{ fontSize: "15px", color: "#E2E8F0", lineHeight: "1.8", fontWeight: "400" }}>
                The LLM agent itself is a commodity. <strong style={{ color: "#FF7900" }}>The value is entirely in the harness.</strong> Stripe proved this — their agent is a fork of an open-source tool merging 1,000+ PRs/week. AT&T's advantage won't come from a better model; it will come from pre-warmed devboxes with AT&T's internal toolchain, a 300-tool Nexus MCP server, hardcoded CPNI compliance gates, and a 3-tier test feedback loop tuned to AT&T's BSS/OSS/5G test suites.
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
              {[
                { title: "Copilot / Cursor", type: "Interactive", color: "#475569", items: ["Engineer prompts, AI suggests", "Human accepts/rejects each line", "~2-3x productivity gain", "Engineer still writes code", "No parallelism"] },
                { title: "Current AT&T State", type: "Manual", color: "#EF4444", items: ["100% human-written code", "Bottlenecked by headcount", "BSS modernization: years-long", "Repetitive migration work", "Scale = hire more engineers"] },
                { title: "Project Packets", type: "Unattended", color: "#00A8E0", items: ["Fire and forget", "5-20 agents in parallel", "10-50x leverage multiplier", "Engineer reviews output only", "Scale = spin up more agents"] },
              ].map(col => (
                <div key={col.title} style={{
                  background: "#080D18",
                  border: `1px solid ${col.color}40`,
                  borderRadius: "8px",
                  padding: "20px"
                }}>
                  <div style={{ color: col.color, fontSize: "9px", fontWeight: "700", letterSpacing: "2px", marginBottom: "6px" }}>{col.type}</div>
                  <div style={{ color: "#F1F5F9", fontSize: "14px", fontWeight: "700", marginBottom: "14px" }}>{col.title}</div>
                  {col.items.map((item, i) => (
                    <div key={i} style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
                      <span style={{ color: col.color, fontSize: "10px", marginTop: "3px" }}>▸</span>
                      <span style={{ fontSize: "12px", color: "#64748B", lineHeight: "1.5" }}>{item}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6-LAYER ARCHITECTURE */}
        {tab === "layers" && (
          <div>
            <p style={{ color: "#475569", fontSize: "13px", marginBottom: "24px" }}>
              Click any layer to expand the enterprise deep-dive. The agent core is commodity — the harness is the product.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: activeLayer ? "1fr 1fr" : "1fr", gap: "24px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {layers.map(layer => (
                  <div key={layer.id} className="layer-card"
                    onClick={() => setActiveLayer(activeLayer === layer.id ? null : layer.id)}
                    style={{
                      background: activeLayer === layer.id ? layer.bg : "#080D18",
                      border: `1px solid ${activeLayer === layer.id ? layer.border : "#0F1F35"}`,
                      borderRadius: "8px",
                      padding: "18px 22px",
                    }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div style={{
                        background: layer.bg, border: `1px solid ${layer.border}`,
                        borderRadius: "6px", width: "40px", height: "40px",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "18px", flexShrink: 0
                      }}>{layer.icon}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <span style={{ color: layer.color, fontSize: "10px", fontWeight: "700", letterSpacing: "1.5px", fontFamily: "'IBM Plex Mono', monospace" }}>{layer.code}</span>
                          <span style={{ color: "#F1F5F9", fontSize: "14px", fontWeight: "600" }}>{layer.title}</span>
                        </div>
                        <div style={{ color: "#475569", fontSize: "12px", marginTop: "2px" }}>{layer.subtitle}</div>
                      </div>
                      <div style={{ color: "#1E293B", fontSize: "14px" }}>{activeLayer === layer.id ? "▲" : "▼"}</div>
                    </div>
                    {activeLayer === layer.id && (
                      <div style={{ marginTop: "16px", paddingTop: "16px", borderTop: `1px solid ${layer.border}` }}>
                        <p style={{ color: "#94A3B8", fontSize: "13px", lineHeight: "1.7" }}>{layer.summary}</p>
                        <div style={{
                          background: "rgba(0,0,0,0.4)", border: "1px solid #0F1F35",
                          borderRadius: "4px", padding: "10px 14px",
                          margin: "14px 0 0", fontSize: "11px", color: layer.color,
                          fontFamily: "'IBM Plex Mono', monospace", lineHeight: "1.5"
                        }}>→ {layer.architecture}</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {active && (
                <div className="fade-in" style={{
                  background: active.bg, border: `1px solid ${active.border}`,
                  borderRadius: "8px", padding: "26px", alignSelf: "start",
                  position: "sticky", top: "20px"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "22px" }}>
                    <span style={{ fontSize: "26px" }}>{active.icon}</span>
                    <div>
                      <div style={{ color: active.color, fontSize: "9px", fontWeight: "700", letterSpacing: "2px", fontFamily: "'IBM Plex Mono', monospace" }}>{active.code} — AT&T DEEP DIVE</div>
                      <div style={{ color: "#F1F5F9", fontSize: "16px", fontWeight: "700" }}>{active.title}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                    {active.details.map((d, i) => (
                      <div key={i} style={{
                        background: "rgba(0,0,0,0.35)", border: "1px solid #0F1F35",
                        borderRadius: "6px", padding: "14px 16px"
                      }}>
                        <div style={{ color: active.color, fontSize: "10px", fontWeight: "700", letterSpacing: "1px", marginBottom: "7px" }}>◆ {d.label.toUpperCase()}</div>
                        <div style={{ color: "#94A3B8", fontSize: "12px", lineHeight: "1.7" }}>{d.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* SYSTEM FLOW */}
        {tab === "flow" && (
          <div className="fade-in">
            <p style={{ color: "#475569", fontSize: "13px", marginBottom: "28px" }}>
              End-to-end: Teams message → merged PR. Zero lines of human-written code.
            </p>
            {[
              { n: "01", t: "Engineer sends Teams message", d: "Tags @Packets with task description. Orchestrator reads entire thread — Jira links, Confluence docs, ServiceNow incident notes, stack traces.", c: "#00A8E0", badge: "ENTRY", time: "0s" },
              { n: "02", t: "Deterministic context pre-fetch", d: "No LLM yet. Orchestrator fetches Jira ticket details, Confluence architecture docs, SonarQube history, AT&T code graph results — all via MCP, deterministically.", c: "#00A8E0", badge: "ORCHESTRATOR", time: "~5s" },
              { n: "03", t: "Devbox VM spins up", d: "Pre-warmed VM from pool. AT&T internal toolchain loaded. Maven/Gradle, internal NPM registry, SonarQube scanner ready. No internet, no production access.", c: "#4CAF50", badge: "INFRA", time: "~15s" },
              { n: "04", t: "AT&T Nexus MCP: curated tool subset", d: "Agent receives 15-20 tools relevant to this task and squad. Billing squad: BSS tools. Network automation squad: ARIA/AOTS tools. Context window optimized.", c: "#FF7900", badge: "NEXUS MCP", time: "~18s" },
              { n: "05", t: "LLM writes code", d: "Creative phase. Agent navigates AT&T code graph, reads existing patterns, implements the task. May iterate through several tool calls and file reads.", c: "#9C27B0", badge: "LLM", time: "2–8 min" },
              { n: "06", t: "GATE: SonarQube + Checkstyle (hardcoded)", d: "Mandatory. Cannot be skipped. Checks code quality, AT&T standards, null-safety, API contract compliance. Violations fed directly back to agent.", c: "#EF4444", badge: "GATE", time: "+8s" },
              { n: "07", t: "GATE: CPNI compliance scan (hardcoded)", d: "Scans for PII logging patterns, insecure data handling, non-compliant API calls. AT&T's regulatory obligation. Structurally cannot be bypassed by the agent.", c: "#EF4444", badge: "COMPLIANCE GATE", time: "+5s" },
              { n: "08", t: "LLM fixes issues", d: "Agent receives specific lint/compliance output and patches targeted issues. Not a rewrite — surgical fixes to flagged lines.", c: "#9C27B0", badge: "LLM", time: "+2 min" },
              { n: "09", t: "GATE: Git commit (hardcoded)", d: "Mandatory checkpoint. Clean commit with AT&T commit message standard. Ensures traceable history regardless of LLM behavior.", c: "#EF4444", badge: "GATE", time: "+2s" },
              { n: "10", t: "CI selective test run", d: "BSS/OSS/5G tests mapped to changed modules only. Many tests include auto-fix scripts. Avoids running AT&T's full multi-hour test suite per PR.", c: "#FF7900", badge: "CI", time: "varies" },
              { n: "11", t: "Agent self-fix (max 2 retries)", d: "Test failure with no auto-fix → error logs sent to Packet → fix → re-push. Hard cap at 2 rounds. Beyond that: flag to engineer. Cost-aware design.", c: "#FF7900", badge: "RETRY CAP", time: "+retries" },
              { n: "12", t: "PR created (AT&T template)", d: "Branch pushed. PR opened with linked Jira ticket, SonarQube gate status, test coverage delta, CPNI scan result, and Packets-generated change summary.", c: "#00A8E0", badge: "OUTPUT", time: "auto" },
              { n: "13", t: "Dual engineer review & merge", d: "AT&T change management: two engineer sign-offs required. Packets fits existing governance. Human oversight preserved at the merge layer — not removed.", c: "#4CAF50", badge: "HUMAN", time: "human" },
            ].map((s, i) => (
              <div key={i} style={{ display: "flex", gap: "16px", marginBottom: "10px", alignItems: "flex-start" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                  <div style={{
                    background: s.c + "18", border: `1px solid ${s.c}50`,
                    color: s.c, fontSize: "10px", fontWeight: "700",
                    width: "34px", height: "34px", borderRadius: "50%",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: "'IBM Plex Mono', monospace"
                  }}>{s.n}</div>
                  {i < 12 && <div style={{ width: "1px", height: "10px", background: "#0F1F35", margin: "2px 0" }} />}
                </div>
                <div style={{
                  background: "#080D18", border: "1px solid #0F1F35",
                  borderRadius: "6px", padding: "12px 16px", flex: 1,
                  display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px"
                }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "5px" }}>
                      <span style={{ color: "#F1F5F9", fontSize: "13px", fontWeight: "600" }}>{s.t}</span>
                      <span style={{
                        background: s.c + "18", color: s.c,
                        fontSize: "9px", fontWeight: "700", letterSpacing: "0.8px",
                        padding: "2px 6px", borderRadius: "3px", fontFamily: "'IBM Plex Mono', monospace"
                      }}>{s.badge}</span>
                    </div>
                    <div style={{ color: "#475569", fontSize: "12px", lineHeight: "1.6" }}>{s.d}</div>
                  </div>
                  <div style={{
                    background: s.c + "12", color: s.c,
                    fontSize: "10px", padding: "3px 8px", borderRadius: "3px",
                    flexShrink: 0, fontWeight: "600", fontFamily: "'IBM Plex Mono', monospace"
                  }}>{s.time}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ROADMAP */}
        {tab === "roadmap" && (
          <div className="fade-in">
            <p style={{ color: "#475569", fontSize: "13px", marginBottom: "28px" }}>
              Three-phase rollout: pilot on a known use case, validate the harness, then scale org-wide.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginBottom: "32px" }}>
              {roadmap.map((r, i) => (
                <div key={i} style={{
                  background: "#080D18", border: `1px solid ${r.color}30`,
                  borderRadius: "8px", padding: "24px 28px",
                  display: "grid", gridTemplateColumns: "200px 1fr", gap: "24px", alignItems: "start"
                }}>
                  <div>
                    <div style={{ color: r.color, fontSize: "10px", fontWeight: "700", letterSpacing: "2px", marginBottom: "6px", fontFamily: "'IBM Plex Mono', monospace" }}>{r.phase}</div>
                    <div style={{ color: "#F1F5F9", fontSize: "16px", fontWeight: "700", lineHeight: "1.3", marginBottom: "8px" }}>{r.title}</div>
                    <div style={{
                      background: r.color + "18", color: r.color,
                      fontSize: "10px", fontWeight: "600", letterSpacing: "0.5px",
                      padding: "4px 10px", borderRadius: "4px", display: "inline-block",
                      fontFamily: "'IBM Plex Mono', monospace"
                    }}>{r.duration}</div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                    {r.items.map((item, j) => (
                      <div key={j} style={{ display: "flex", gap: "8px" }}>
                        <span style={{ color: r.color, marginTop: "2px", flexShrink: 0, fontSize: "12px" }}>▸</span>
                        <span style={{ color: "#94A3B8", fontSize: "13px", lineHeight: "1.5" }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div style={{ background: "#080D18", border: "1px solid #0F1F35", borderRadius: "8px", padding: "22px" }}>
                <div style={{ color: "#00A8E0", fontSize: "10px", fontWeight: "700", letterSpacing: "2px", marginBottom: "14px" }}>SUCCESS METRICS</div>
                {[
                  ["PRs merged/week (unattended)", "50 → 200 → 500+"],
                  ["CI pass rate on first attempt", "> 75%"],
                  ["Engineer review time per PR", "< 30 minutes"],
                  ["CPNI gate violations", "0 escapes to prod"],
                  ["BSS Java 8→21 migration velocity", "3x current pace"],
                ].map(([k, v], i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", gap: "12px" }}>
                    <span style={{ color: "#64748B", fontSize: "12px" }}>{k}</span>
                    <span style={{ color: "#00A8E0", fontSize: "12px", fontFamily: "'IBM Plex Mono', monospace", flexShrink: 0 }}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{ background: "#080D18", border: "1px solid #0F1F35", borderRadius: "8px", padding: "22px" }}>
                <div style={{ color: "#FF7900", fontSize: "10px", fontWeight: "700", letterSpacing: "2px", marginBottom: "14px" }}>RISKS & MITIGATIONS</div>
                {[
                  ["LLM hallucinates AT&T APIs", "Sourcegraph code graph + MCP tool validation"],
                  ["CPNI compliance gap", "Hardcoded scan gate — agent cannot bypass"],
                  ["Legacy mainframe edge cases", "Human escalation after 2 CI retries"],
                  ["Tool proliferation in Nexus", "Curated subsets, quarterly tool audit"],
                ].map(([risk, mit], i) => (
                  <div key={i} style={{ marginBottom: "12px" }}>
                    <div style={{ color: "#EF4444", fontSize: "11px", marginBottom: "3px" }}>⚠ {risk}</div>
                    <div style={{ color: "#64748B", fontSize: "11px", paddingLeft: "14px" }}>→ {mit}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ENGINEERING IMPACT */}
        {tab === "engineers" && (
          <div className="fade-in">
            <p style={{ color: "#475569", fontSize: "13px", marginBottom: "28px" }}>
              What changes for AT&T engineers — and what gets more valuable.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "24px" }}>
              <div style={{ background: "#080D18", border: "1px solid #EF444430", borderRadius: "8px", padding: "22px" }}>
                <div style={{ color: "#EF4444", fontSize: "10px", fontWeight: "700", letterSpacing: "2px", marginBottom: "14px" }}>BEING AUTOMATED BY PACKETS</div>
                {["Boilerplate CRUD implementation", "Java version migration patterns", "API contract stub generation", "Test fixture creation", "Config file updates and schema migrations", "Standard REST endpoint scaffolding"].map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: "8px", marginBottom: "9px" }}>
                    <span style={{ color: "#EF4444", fontSize: "11px", marginTop: "2px" }}>✕</span>
                    <span style={{ color: "#475569", fontSize: "12px", textDecoration: "line-through" }}>{item}</span>
                  </div>
                ))}
              </div>
              <div style={{ background: "#080D18", border: "1px solid #4CAF5030", borderRadius: "8px", padding: "22px" }}>
                <div style={{ color: "#4CAF50", fontSize: "10px", fontWeight: "700", letterSpacing: "2px", marginBottom: "14px" }}>BECOMING MORE VALUABLE</div>
                {["Writing precise task descriptions for Packets", "Reviewing agent output critically and efficiently", "Designing and owning AT&T Nexus MCP tools", "Building the 6-layer harness itself", "CI/CD architecture and selective test mapping", "System design for hybrid agent pipelines"].map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: "8px", marginBottom: "9px" }}>
                    <span style={{ color: "#4CAF50", fontSize: "11px", marginTop: "2px" }}>✓</span>
                    <span style={{ color: "#94A3B8", fontSize: "12px" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{
              background: "linear-gradient(135deg, rgba(0,168,224,0.06), rgba(255,121,0,0.04))",
              border: "1px solid rgba(0,168,224,0.2)", borderRadius: "8px", padding: "26px 30px", marginBottom: "20px"
            }}>
              <div style={{ color: "#00A8E0", fontSize: "10px", fontWeight: "700", letterSpacing: "2px", marginBottom: "12px" }}>THE FACTORY ANALOGY</div>
              <p style={{ color: "#94A3B8", fontSize: "13px", lineHeight: "1.8" }}>
                Stripe's framing applies directly to AT&T: <strong style={{ color: "#F1F5F9" }}>be a producer — build the factory, don't be what the factory replaces.</strong> AT&T engineers who own the Packets harness, the Nexus MCP toolset, and the CI/CD pipeline are the engineers whose leverage grows 10x as the system scales. Those who only write code that Packets can write are the ones whose role is most at risk.
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "14px" }}>
              {[
                { icon: "🔌", title: "Own the Nexus MCP", desc: "Building and maintaining AT&T's 300+ tool MCP server is the highest-leverage infrastructure role in the Packets world. Every tool you add multiplies every agent that uses it.", c: "#00A8E0" },
                { icon: "⚙️", title: "Design hybrid pipelines", desc: "Knowing when to use an LLM step vs. a deterministic gate — and building the pipeline accordingly — is non-trivial systems design. This is where senior engineers create the most value.", c: "#FF7900" },
                { icon: "🧪", title: "Own the test infrastructure", desc: "AT&T's selective CI test mapping, auto-fix scripts, and 3-tier feedback loop are what make Packets reliable at scale. Whoever owns this owns the quality bar for all agent output.", c: "#4CAF50" },
                { icon: "📋", title: "Master task specification", desc: "Writing a Packets task description is a new engineering skill. Precise, unambiguous task specs produce clean PRs. Vague specs produce garbage. This is prompt engineering as a professional discipline.", c: "#9C27B0" },
              ].map((card, i) => (
                <div key={i} style={{
                  background: "#080D18", border: `1px solid ${card.c}25`,
                  borderRadius: "8px", padding: "18px"
                }}>
                  <div style={{ fontSize: "22px", marginBottom: "10px" }}>{card.icon}</div>
                  <div style={{ color: "#F1F5F9", fontSize: "13px", fontWeight: "700", marginBottom: "8px" }}>{card.title}</div>
                  <div style={{ color: "#64748B", fontSize: "12px", lineHeight: "1.6" }}>{card.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
