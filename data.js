window.DATA = {
  "entries": [
    {
      "name": "anthropic-cybersecurity-skills",
      "type": "repo",
      "tags": [
        "security",
        "ai-agents",
        "agent-skills",
        "open-source"
      ],
      "related": [
        "skillspector",
        "claude-code-large-codebases"
      ],
      "url": "https://github.com/mukul975/Anthropic-Cybersecurity-Skills",
      "added": "2026-05-31",
      "attributes": {
        "pricing": "free",
        "open_source": true,
        "maker": "Mahipal Jangra (@mukul975)",
        "license": "Apache-2.0"
      },
      "summary": "Library of 754 cybersecurity skills for AI agents, mapped to MITRE ATT&CK, NIST CSF, ATLAS, D3FEND, and AI RMF.",
      "body": "A community-maintained collection of 754 production-grade cybersecurity\nworkflows packaged as agent skills, spanning 26 domains (threat hunting,\nmalware analysis, incident response, cloud security, etc.). Each skill maps\nto industry frameworks and includes step-by-step execution and verification.\nWorks with Claude Code, Cursor, Copilot, Gemini CLI, LangChain, CrewAI, and\nany platform supporting the agentskills.io standard. Pair with\n[[skillspector]] to scan before installing.",
      "degree": 6
    },
    {
      "name": "claude-code-large-codebases",
      "type": "concept",
      "tags": [
        "ai-codegen",
        "agent-skills",
        "claude-code",
        "documentation"
      ],
      "related": [
        "cursor",
        "anthropic-cybersecurity-skills"
      ],
      "url": "https://code.claude.com/docs/en/large-codebases",
      "added": "2026-05-31",
      "attributes": {
        "maker": "Anthropic",
        "pricing": "free",
        "open_source": false
      },
      "summary": "Official Claude Code guide for scoping the agent to part of a monorepo or large codebase.",
      "body": "Anthropic's reference doc for configuring Claude Code in monorepos and very\nlarge single-tree codebases. Covers per-directory CLAUDE.md layering,\n`claudeMdExcludes`, Read deny rules, code-intelligence plugins, sparse\nworktrees (`worktree.sparsePaths`), `additionalDirectories` / `--add-dir`,\nper-directory skills, and when to move conventions into plugins or MCP\nservers. Useful as the canonical reference when setting up Claude Code on\na repo big enough that default context loading becomes a problem.",
      "degree": 4
    },
    {
      "name": "cursor",
      "type": "tool",
      "tags": [
        "ai-codegen",
        "editor",
        "frontend"
      ],
      "related": [
        "v0"
      ],
      "url": "https://cursor.com",
      "added": "2026-05-29",
      "attributes": {
        "pricing": "freemium",
        "open_source": false,
        "maker": "Anysphere",
        "output": "Code edits"
      },
      "summary": "AI-first code editor built on VS Code.",
      "body": "Cursor is an AI-powered code editor (a VS Code fork) by Anysphere. It offers\ninline edits, codebase-aware chat, and agentic multi-file changes. Popular\nwith developers wanting deep AI integration in their daily editor rather\nthan a separate chat window.",
      "degree": 3
    },
    {
      "name": "figma",
      "type": "tool",
      "tags": [
        "design",
        "frontend"
      ],
      "related": [
        "v0"
      ],
      "url": "https://figma.com",
      "added": "2026-05-29",
      "attributes": {
        "pricing": "freemium",
        "open_source": false,
        "maker": "Figma",
        "output": "Design files"
      },
      "summary": "Collaborative interface design and prototyping tool.",
      "body": "Figma is the dominant browser-based collaborative design tool for UI/UX,\nprototyping, and design systems. It's increasingly an entry point for\ndesign-to-code workflows, with plugins and AI tools that export to code.\nAcquired by Adobe (deal later abandoned), it remains the industry standard.",
      "degree": 2
    },
    {
      "name": "fundamental",
      "type": "company",
      "tags": [
        "foundation-models",
        "enterprise-ai",
        "tabular-data"
      ],
      "related": [],
      "url": "https://fundamental.tech",
      "added": "2026-05-31",
      "attributes": {
        "pricing": "enterprise",
        "open_source": false,
        "maker": "Fundamental Technologies Inc.",
        "funding": "Series A $255M (Feb 2026)"
      },
      "summary": "Foundation models for tabular enterprise data; flagship model is NEXUS.",
      "body": "Fundamental builds large foundation models pre-trained on billions of\nreal-world enterprise tables — a modality LLMs trained on text largely skip.\nFlagship model NEXUS is pitched for prediction and decision tasks across\nenterprises and governments, deployable \"in one line of code.\" Founded by\nDeepMind alumni; raised a $255M Series A in February 2026. Positioned as\ndefining a new AI category for tabular data rather than competing directly\nwith text LLMs.",
      "degree": 0
    },
    {
      "name": "nango",
      "type": "service",
      "tags": [
        "infrastructure",
        "integrations",
        "api",
        "ai-agents",
        "open-source"
      ],
      "related": [],
      "url": "https://nango.dev",
      "added": "2026-05-31",
      "attributes": {
        "pricing": "freemium",
        "open_source": true,
        "maker": "Nango (NangoHQ)",
        "hosting": "managed or self-hosted"
      },
      "summary": "Open-source platform for building product integrations to 800+ APIs, with first-class AI agent support.",
      "body": "Nango is an integration platform that lets developers connect products and AI\nagents to 800+ third-party APIs. It handles OAuth and auth flows, generates\nsyncs/actions/webhooks/triggers from plain-English descriptions, and ships\nscheduling and observability out of the box. Open-source with a managed cloud\ntier; raised $7.5M seed led by Gradient (YC, Horizon also in). Commonly\ncompared with Merge and Paragon in the unified-API / embedded-integrations\nspace.",
      "degree": 6
    },
    {
      "name": "nemo-guardrails",
      "type": "repo",
      "tags": [
        "llm-safety",
        "ai-agents",
        "security",
        "rag",
        "open-source"
      ],
      "related": [
        "skillspector"
      ],
      "url": "https://github.com/NVIDIA/NeMo-Guardrails",
      "added": "2026-05-31",
      "attributes": {
        "pricing": "free",
        "open_source": true,
        "maker": "NVIDIA",
        "license": "Apache-2.0",
        "hosting": "self-hosted"
      },
      "summary": "Open-source toolkit for adding programmable safety rails to LLM apps via the Colang dialogue language.",
      "body": "NeMo Guardrails is NVIDIA's open-source Python toolkit for putting programmable\nsafety controls around LLM-based conversational systems. It defines five rail\ntypes — input, dialog, retrieval, execution, and output — driven by Colang, a\nPython-like DSL for modeling multi-turn dialogue flows and constraints. Used to\nblock jailbreaks, enforce topic restrictions, fact-check RAG answers, and\nmoderate outputs. Works with OpenAI, Llama, Falcon, etc., as a library or\nstandalone server; commonly compared with Guardrails AI, LLM Guard, and Meta's\nLlama Guard. Pairs with [[skillspector]] as another NVIDIA-published AI-safety\ntool.",
      "degree": 6
    },
    {
      "name": "pinecone",
      "type": "service",
      "tags": [
        "vector-db",
        "infrastructure",
        "rag"
      ],
      "related": [
        "weaviate"
      ],
      "url": "https://pinecone.io",
      "added": "2026-05-29",
      "attributes": {
        "pricing": "freemium",
        "open_source": false,
        "maker": "Pinecone",
        "hosting": "managed"
      },
      "summary": "Managed vector database for similarity search and RAG.",
      "body": "Pinecone is a fully managed vector database used for semantic search,\nrecommendations, and retrieval-augmented generation (RAG). It abstracts\naway index management and scaling, charging for managed convenience.\nCommonly compared with open-source alternatives like Weaviate and Qdrant.",
      "degree": 4
    },
    {
      "name": "skillspector",
      "type": "repo",
      "tags": [
        "security",
        "ai-agents",
        "agent-skills",
        "open-source"
      ],
      "related": [
        "anthropic-cybersecurity-skills"
      ],
      "url": "https://github.com/NVIDIA/SkillSpector",
      "added": "2026-05-31",
      "attributes": {
        "pricing": "free",
        "open_source": true,
        "maker": "NVIDIA",
        "license": "Apache-2.0"
      },
      "summary": "Security scanner that audits AI-agent skills for vulnerabilities before installation.",
      "body": "SkillSpector is NVIDIA's open-source security scanner for AI-agent skills\n(Claude Code, Codex CLI, Gemini CLI, etc.). It runs two-stage analysis —\nfast static pattern matching across 64 vulnerability patterns in 16\ncategories, plus optional LLM semantic evaluation — and queries OSV.dev for\nCVEs. Outputs terminal, JSON, Markdown, and SARIF reports with 0–100 risk\nscoring. Intended as a pre-deployment gate before installing third-party\nskills from sources like [[anthropic-cybersecurity-skills]].",
      "degree": 6
    },
    {
      "name": "supermemory",
      "type": "service",
      "tags": [
        "vector-db",
        "infrastructure",
        "rag",
        "ai-memory",
        "open-source"
      ],
      "related": [
        "pinecone",
        "weaviate"
      ],
      "url": "https://supermemory.ai",
      "added": "2026-05-30",
      "attributes": {
        "pricing": "freemium",
        "open_source": true,
        "maker": "Supermemory (Dhravya Shah)",
        "hosting": "managed or self-hosted"
      },
      "summary": "Memory and context layer API for AI agents with hybrid search and user profiles.",
      "body": "Supermemory is a memory infrastructure platform for AI agents — combining vector\nsearch, hybrid retrieval, a memory-graph engine, user profiles, and extractors\nfor PDFs/web/images behind a single API. Open-source core with a managed cloud\ntier; raised ~$3M seed backed by Susa Ventures and Google/OpenAI/Meta execs.\nPositioned as an opinionated alternative to rolling your own RAG stack on top\nof raw vector DBs like Pinecone or Weaviate.",
      "degree": 6
    },
    {
      "name": "v0",
      "type": "tool",
      "tags": [
        "design",
        "frontend",
        "ai-codegen"
      ],
      "related": [
        "figma",
        "cursor"
      ],
      "url": "https://v0.dev",
      "added": "2026-05-29",
      "attributes": {
        "pricing": "freemium",
        "open_source": false,
        "maker": "Vercel",
        "output": "React/Tailwind"
      },
      "summary": "AI UI generation from text prompts.",
      "body": "v0 by Vercel turns natural-language prompts (and screenshots) into React +\nTailwind component code. It's aimed at quickly scaffolding UI that you then\nrefine, and integrates tightly with the Vercel/Next.js ecosystem. Competes\nwith other AI codegen tools on the frontend-generation niche.",
      "degree": 3
    },
    {
      "name": "weaviate",
      "type": "repo",
      "tags": [
        "vector-db",
        "infrastructure",
        "rag",
        "open-source"
      ],
      "related": [
        "pinecone"
      ],
      "url": "https://github.com/weaviate/weaviate",
      "added": "2026-05-29",
      "attributes": {
        "pricing": "free",
        "open_source": true,
        "maker": "Weaviate",
        "hosting": "self-hosted or managed"
      },
      "summary": "Open-source vector database with hybrid search.",
      "body": "Weaviate is an open-source vector database supporting hybrid (vector +\nkeyword) search, built-in vectorization modules, and self-hosting or a\nmanaged cloud option. A frequent open-source alternative to Pinecone for\nRAG and semantic search workloads.",
      "degree": 6
    }
  ]
};
