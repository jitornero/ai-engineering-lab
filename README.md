
# AI Engineering Lab

A hands-on learning project focused on AI agent development, LLM observability, AI evaluation, cloud deployment, and continuous evaluation.

## Objectives

- Develop and understand AI agents from scratch.
- Instrument LLM applications with Langfuse and OpenTelemetry.
- Design reliable evaluation strategies for AI systems.
- Deploy AI applications securely in the cloud.
- Implement automated evaluation pipelines and quality gates.
- Explore RAG and multi-agent architectures.
- Apply Quality Engineering principles to AI-powered applications.

## Project Status

Planning and early development.

This repository will evolve incrementally through practical experiments, implementations, technical documentation, and evaluation results.

## Roadmap

### Phase 1 — Agent Development

- [ ] Initialize a Node.js and TypeScript project.
- [ ] Connect to an LLM through its API.
- [ ] Create a basic AI agent.
- [ ] Implement system prompts.
- [ ] Implement structured outputs.
- [ ] Implement tool calling.
- [ ] Manage context and conversation state.
- [ ] Implement error handling and retries.

### Phase 2 — Instrumentation & Observability

- [ ] Create a Langfuse project.
- [ ] Integrate the Langfuse TypeScript SDK.
- [ ] Understand traces, spans, and generations.
- [ ] Track inputs and outputs.
- [ ] Monitor token usage, costs, and latency.
- [ ] Instrument tool executions.
- [ ] Explore prompt management and versioning.
- [ ] Understand OpenTelemetry fundamentals.

### Phase 3 — AI Evaluation

- [ ] Define evaluation criteria and quality metrics.
- [ ] Create evaluation datasets.
- [ ] Build a golden dataset.
- [ ] Implement deterministic evaluators.
- [ ] Implement LLM-as-a-Judge.
- [ ] Calibrate automated evaluators against human judgments.
- [ ] Run evaluation experiments.
- [ ] Compare prompts and model versions.
- [ ] Establish an evaluation baseline.
- [ ] Analyze failures and optimize agent behavior.
- [ ] Understand online and offline evaluation.

### Phase 4 — Cloud Deployment

- [ ] Containerize the application with Docker.
- [ ] Configure a Google Cloud project.
- [ ] Deploy the agent to Cloud Run.
- [ ] Configure IAM and authenticated access.
- [ ] Manage credentials using Secret Manager.
- [ ] Configure environment variables.
- [ ] Monitor application health and cloud costs.

### Phase 5 — Continuous Evaluation & CI/CD

- [ ] Configure GitHub Actions.
- [ ] Automate evaluation dataset execution.
- [ ] Implement AI regression testing.
- [ ] Define quality thresholds and quality gates.
- [ ] Prevent deployment when critical evaluations fail.
- [ ] Generate evaluation reports.
- [ ] Implement continuous production monitoring.
- [ ] Explore evaluation-driven optimization.

### Phase 6 — RAG & Knowledge Retrieval

- [ ] Understand embeddings.
- [ ] Explore vector databases.
- [ ] Implement document ingestion.
- [ ] Explore chunking strategies.
- [ ] Implement semantic retrieval.
- [ ] Build a basic RAG application.
- [ ] Evaluate retrieval quality.
- [ ] Evaluate groundedness, relevance, and correctness.

### Phase 7 — Multi-Agent Systems

- [ ] Implement specialized agents.
- [ ] Explore agent orchestration.
- [ ] Implement agent handoffs.
- [ ] Manage shared state.
- [ ] Explore Model Context Protocol (MCP).
- [ ] Implement human-in-the-loop workflows.
- [ ] Evaluate individual agents.
- [ ] Evaluate complete multi-agent workflows.

## Proposed Use Case

An AI Quality Engineering Assistant designed to support software testing activities:

- Requirements analysis.
- Acceptance criteria validation.
- Test case generation.
- Risk and coverage analysis.
- Automation candidate identification.
- Automated quality evaluation.

The initial implementation will focus on a single agent and progressively evolve into a more advanced system.

## Proposed Technology Stack

| Area | Technology |
|---|---|
| Programming language | TypeScript |
| Runtime | Node.js |
| LLM integration | Model provider APIs |
| Observability | Langfuse |
| Instrumentation standard | OpenTelemetry |
| Evaluation | Langfuse and custom evaluators |
| Cloud | Google Cloud Platform |
| Deployment | Cloud Run |
| Containerization | Docker |
| CI/CD | GitHub Actions |
| Version control | Git and GitHub |
| Vector database | PostgreSQL / pgvector (to be evaluated) |

## Engineering Principles

- Incremental development.
- Evaluation-driven development.
- Observability by design.
- Reproducible experiments.
- Secure deployment and least-privilege access.
- Cost awareness.
- Continuous improvement.
- Human validation of automated evaluations.

## Security and Privacy

This project uses synthetic or publicly available data.

API keys, credentials, confidential information, and proprietary datasets must never be committed to this repository.

## Learning Approach

Each phase will include practical implementation, technical documentation, testing, evaluation, and a review of engineering decisions.

The goal is not only to build working AI applications but also to understand how to measure, maintain, and improve their quality.

## Resources

- [Langfuse Documentation](https://langfuse.com/docs)
- [OpenTelemetry Documentation](https://opentelemetry.io/docs/)
- [Google Cloud Documentation](https://cloud.google.com/docs)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Model Context Protocol](https://modelcontextprotocol.io/)
