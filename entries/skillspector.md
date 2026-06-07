---
name: skillspector
type: repo
tags: [security, ai-agents, agent-skills, open-source]
related: [anthropic-cybersecurity-skills]
url: https://github.com/NVIDIA/SkillSpector
added: 2026-05-31
attributes:
  pricing: free
  open_source: true
  maker: NVIDIA
  license: Apache-2.0
summary: Security scanner that audits AI-agent skills for vulnerabilities before installation.
---

SkillSpector is NVIDIA's open-source security scanner for AI-agent skills
(Claude Code, Codex CLI, Gemini CLI, etc.). It runs two-stage analysis —
fast static pattern matching across 64 vulnerability patterns in 16
categories, plus optional LLM semantic evaluation — and queries OSV.dev for
CVEs. Outputs terminal, JSON, Markdown, and SARIF reports with 0–100 risk
scoring. Intended as a pre-deployment gate before installing third-party
skills from sources like [[anthropic-cybersecurity-skills]].
