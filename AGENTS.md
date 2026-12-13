# Codex instructions — Aesthetic Ontocycle

Read README.md and every file in docs/ before substantive changes. This is a research instrument, not a beauty-ranking app. Respond in Japanese unless asked otherwise.

## Non-negotiable principles
- 美を計算可能にすることを目的としない。計算機によって、美を発見する可能性を拡張する。
- Distinguish primary-source text, interpretation, hypothesis, synthetic example, human report and measured data. Never fabricate quotations, page numbers, experiments or embeddings.
- Distinguish semantic proximity, logical entailment, disagreement, historical influence and causal evidence. Do not infer one from another.
- Keep physical conditions, events, lived experience, aesthetic judgments and theory separate but linked. Preserve chronology, conflicting testimony, missing data and unclassified experiences. Never map unknown to zero without explicit semantics.
- No universal beauty score or optimization target. Include counterexamples and alternative interpretations; maintain an ontology that can be revised.
- Protect participant privacy; obtain consent for research collection, anonymize data, avoid publishing raw personal records. Local storage is not secure research storage.
- Treat the current 8D labels as authored illustrative annotations, not LLM embeddings or ground truth. State PCA information loss, metric assumptions and dataset provenance.
- AIsthetics upstream code/ontology has not been retrieved or replicated; verify before claiming compatibility.

## Development workflow
Inspect existing code, run `node --test test.js`, then browser-test the UI. Keep a dependency-free static build unless a documented reason justifies a change. Add tests for new functionality; update README, docs/DECISIONS.md and docs/ROADMAP.md. Preserve current functionality and data export compatibility or document migration. Do not overwrite raw notes. Use small commits. Do not claim deployment or test success without verification.

## First task when asked to publish
Check current Git status and GitHub authentication without exposing credentials; use the user's authorized account. Create `aesthetic-ontocycle` only if not already present; inspect existing remotes before pushing. Review content for private details, credentials and copyrighted excerpts. Confirm public/private visibility if unclear; the user has requested GitHub Pages publication, but do not publish private chat logs or participant records. Push, enable Pages as permitted, verify deployed URL and browser interactions, report exact URL or blocker. Do not use arbitrary credentials. Do not silently overwrite an existing repository.

## Research files
- docs/CONVERSATION.md: chronological reconstructed research context, not verbatim transcript.
- docs/PHILOSOPHY.md: conceptual comparisons and hypotheses.
- docs/RESEARCH.md: research methodology and experiments.
- docs/ADVERSARIAL_REVIEW.md: critiques and acceptance criteria.
- docs/SOURCES.md: candidate references and verification status.
- docs/ROADMAP.md: development priorities.
- docs/DECISIONS.md: rationale and open decisions.
