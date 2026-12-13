# CogniSynth (Automated Research Paper Summarizer & Presentation Generation): implementation notes

## Scope
Owner-reported implementation and evaluation details for CogniSynth (Jan 2026 – Present), a 4-stage GraphRAG pipeline for machine learning research papers.

## Architecture
CogniSynth parses ML research papers with Docling and a vision LLM into a 4-stage GraphRAG pipeline backed by a Neo4j knowledge graph. From an ingested paper it produces an 11-field structured summary, a Q&A chat interface, a slide deck, and a narrated explainer video. Generated explainer video outputs are published on YouTube at https://www.youtube.com/@Paper_Bites.

## Retrieval and grounding
Retrieval combines dense search, BM25, and graph expansion with BGE cross-encoder reranking, plus HyDE query expansion in chat.

Every summary sentence and chat answer links to the source passage it came from. Numbers that fail verification against the paper's tables are flagged and kept out of the narration.

## Evaluation and benchmarks
- Retrieval recall: improved from 87.9% to 95.4% across 173 reference facts on 4 papers (13 facts gained, 0 lost, p = 0.0002).
- Summary benchmark (3 papers) against Sonnet 5.5, GPT-6 Luna, and Gemini 3.5 Flash-Lite: a Claude judge found 95% to 99% of the pipeline's summary sentences supported by the paper, compared to 87% to 89% for Gemini 3.5 Flash-Lite. Given the pipeline's retrieved evidence, Sonnet 5.5 covered 16% more reference facts.
- Historical note: an earlier unverified 82.46% benchmark narrative is retired and archived outside the indexed corpus in reference/legacy-content/.
