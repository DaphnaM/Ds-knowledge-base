---
name: nemo-guardrails
type: repo
tags: [llm-safety, ai-agents, security, rag, open-source]
related: [skillspector]
url: https://github.com/NVIDIA/NeMo-Guardrails
added: 2026-05-31
attributes:
  pricing: free
  open_source: true
  maker: NVIDIA
  license: Apache-2.0
  hosting: self-hosted
summary: Open-source toolkit for adding programmable safety rails to LLM apps via the Colang dialogue language.
---

NeMo Guardrails is NVIDIA's open-source Python toolkit for putting programmable
safety controls around LLM-based conversational systems. It defines five rail
types — input, dialog, retrieval, execution, and output — driven by Colang, a
Python-like DSL for modeling multi-turn dialogue flows and constraints. Used to
block jailbreaks, enforce topic restrictions, fact-check RAG answers, and
moderate outputs. Works with OpenAI, Llama, Falcon, etc., as a library or
standalone server; commonly compared with Guardrails AI, LLM Guard, and Meta's
Llama Guard. Pairs with [[skillspector]] as another NVIDIA-published AI-safety
tool.
