---
name: claude-code-large-codebases
type: concept
tags: [ai-codegen, agent-skills, claude-code, documentation]
related: [cursor, anthropic-cybersecurity-skills]
url: https://code.claude.com/docs/en/large-codebases
added: 2026-05-31
attributes:
  maker: Anthropic
  pricing: free
  open_source: false
summary: Official Claude Code guide for scoping the agent to part of a monorepo or large codebase.
---

Anthropic's reference doc for configuring Claude Code in monorepos and very
large single-tree codebases. Covers per-directory CLAUDE.md layering,
`claudeMdExcludes`, Read deny rules, code-intelligence plugins, sparse
worktrees (`worktree.sparsePaths`), `additionalDirectories` / `--add-dir`,
per-directory skills, and when to move conventions into plugins or MCP
servers. Useful as the canonical reference when setting up Claude Code on
a repo big enough that default context loading becomes a problem.
