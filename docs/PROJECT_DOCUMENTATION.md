# Comprehensive Project Documentation
## Evidence-Grounded AI Framework for Cross-Corpus Innovation Assessment and Recommendation Using Research Papers and Patents

**Version:** 2.0.0  
**Course / Context:** MCA Semester 3 Applied AI Research Project  
**Developers:** Jamshed Ahmad & Gaurav Chavan  
**Primary Documentation Path:** `docs/PROJECT_DOCUMENTATION.md`

---

## Table of Contents
1. [Executive Summary & Problem Statement](#1-executive-summary--problem-statement)
2. [System Objectives & Core Contributions](#2-system-objectives--core-contributions)
3. [System Architecture & Separation of Responsibilities](#3-system-architecture--separation-of-responsibilities)
4. [End-to-End Project Workflow (14-Stage Pipeline)](#4-end-to-end-project-workflow-14-stage-pipeline)
5. [Research Methodology](#5-research-methodology)
6. [AI & Deep Learning Models Specification](#6-ai--deep-learning-models-specification)
7. [Empirical Benchmarks & Evaluation Results](#7-empirical-benchmarks--evaluation-results)
8. [Complete Technology Stack](#8-complete-technology-stack)
9. [Backend API, Database, Security & Reporting](#9-backend-api-database-security--reporting)
10. [Frontend Web Application & 3D Visualization](#10-frontend-web-application--3d-visualization)
11. [Repository Structure & Key Modules](#11-repository-structure--key-modules)
12. [Setup, Execution & Reproducibility](#12-setup-execution--reproducibility)
13. [Operational Scope & Legal Disclaimer](#13-operational-scope--legal-disclaimer)

---

## 1. Executive Summary & Problem Statement

### 1.1 Background
Technological innovation sits at the intersection of two largely disconnected knowledge ecosystems:
1. **Scientific Research Literature (e.g., OpenAlex):** Documents foundational algorithms, hypotheses, experimental benchmarks, and openly acknowledged methodological limitations.
2. **Industrial Patent Literature (e.g., European Patent Office — EPO OPS):** Documents legal claim boundaries, commercial embodiments, industrial apparatuses, and prior-art restrictions.

### 1.2 Core Problems Addressed
- **Domain Silo Problem:** Traditional search and bibliometric platforms analyze academic papers and patent databases in isolation. Cross-corpus citation matching alone is insufficient because less than 5% of patents explicitly cite recent academic publications.
- **Cross-Corpus Vocabulary Mismatch:** Academic authors use exploratory scientific terminology (e.g., *"message passing graph neural network"*), whereas patent attorneys write in broad, defensive legal phrasing (e.g., *"distributed topological node processing apparatus"*). Pure keyword search fails to bridge this gap.
- **LLM Hallucination Risk:** Unconstrained generative Large Language Models (LLMs) frequently fabricate patent numbers, misrepresent claim scopes, and invent non-existent academic citations, making them unsafe for R&D and intellectual-property decision support.

### 1.3 Proposed Solution
This project implements an **end-to-end, evidence-grounded AI decision-support platform** that eliminates unconstrained generative hallucinations. It combines **live dual-corpus API ingestion** (OpenAlex + EPO OPS v3.2), **Hybrid Retrieval-Augmented Generation (BM25 + TF-IDF + MiniLM + FAISS + RRF)**, **custom PyTorch neural networks** for relationship prediction and multi-task research gap detection, **6-factor operational innovation scoring**, and a **strict post-generation evidence validation gate** ensuring every finding is anchored in exact cited passages and verifiable URLs.

---

## 2. System Objectives & Core Contributions

1. **Live Dual-Corpus Ingestion & Fallback Resilience:** Synchronously retrieves scholarly works from **OpenAlex** and patent publications/claims from **EPO OPS v3.2** (OAuth2), with an offline deterministic `mock` mode using verified local fixtures.
2. **Hybrid Multi-Modal RAG Retrieval:** Fuses sparse lexical retrieval (**Okapi BM25**, **TF-IDF**) and 384-dimensional dense semantic vector search (**Sentence-Transformers `all-MiniLM-L6-v2` + FAISS**) via **Reciprocal Rank Fusion (RRF, $k=60$)**, followed by second-stage neural cross-encoder reranking (**`cross-encoder/ms-marco-MiniLM-L-6-v2`**).
3. **Leak-Free Cross-Corpus Relationship Learning:** Evaluates paper–patent technical linkages using custom PyTorch architectures trained on **5,544 structured candidate pairs** (from **2,542** cleaned API records: **2,199 papers** and **343 patents**) under strict paper-grouped splitting, achieving up to **97.28% test accuracy** and **0.9602 F1-score**.
4. **Evidence-Grounded Multi-Task Research Gap Detection:** Replaces LLM-based gap synthesis with a **Multi-Task PyTorch Network (`ResearchGapDetectionNetwork`)** coupled with a 6-theme technical taxonomy and token Jaccard deduplication ($sim > 0.45$) to produce **3 to 6 distinct, non-redundant gaps**.
5. **Strict Citation Provenance & Interactive Delivery:** Enforces zero-tolerance passage validation (`EvidenceValidationService`), persists runs in SQLite, renders an interactive **React + HTML5 3D Animated Universe**, streams verified single-paper PDFs (with SSRF hardening), and exports a **16-section ReportLab research intelligence PDF**.

---

## 3. System Architecture & Separation of Responsibilities

The framework enforces a strict architectural separation across five functional responsibilities:

| Responsibility Layer | Core Role | Implemented Modules |
| :--- | :--- | :--- |
| **1. RAG Retrieval Layer** | Harvests, cleans, and ranks relevant papers and patents without making premature relationship or gap assertions. | `app.ingestion`, `app.retrieval` (BM25, TF-IDF, MiniLM, FAISS, RRF, CrossEncoder) |
| **2. Relationship Learning Layer** | Computes non-leaking cross-corpus features and predicts paper–patent linkage probabilities $P(\text{Related} \mid \text{Paper}, \text{Patent}) \in [0, 1]$. | `app.features.relationship_features`, `app.models`, `app.analysis.relationship_analysis` |
| **3. Research Gap Detection Layer** | Extracts sentence-level limitations/claim restrictions and predicts gap severity, category (6 classes), and grounding confidence. | `app.analysis.rationale_extraction`, `app.features.gap_features`, `app.models.gap_detection_model`, `app.analysis.gap_detection` |
| **4. Innovation Assessment Layer** | Quantifies 6-factor opportunity scores (0–100) and builds structured, actionable recommendations. | `app.analysis.innovation_scoring`, `app.analysis.opportunity_generation` |
| **5. Evidence Validation & Presentation Layer** | Rejects ungrounded claims/citations, stores runs in SQLite, serves FastAPI endpoints, builds 16-section PDFs, and drives the React 3D UI. | `app.services.evidence_validation`, `app.database`, `app.api`, `app.services.report_generator`, `frontend/` |

### High-Level Architecture Diagram

```text
                               ┌────────────────────────────────────────┐
                               │       USER RESEARCH IDEA / QUERY       │
                               └───────────────────┬────────────────────┘
                                                   │
                                                   ▼
                               ┌────────────────────────────────────────┐
                               │        1. QueryParser Decomposition    │
                               │ (Domain, Tech, Problem, Salient Terms) │
                               └───────────────────┬────────────────────┘
                                                   │
                      ┌────────────────────────────┴────────────────────────────┐
                      │ [DATA_MODE = live]                                      │ [DATA_MODE = mock]
                      ▼                                                         ▼
         ┌─────────────────────────┐                               ┌─────────────────────────┐
         │ OpenAlex Works API      │                               │ Local Paper Fixtures    │
         │ EPO OPS v3.2 OAuth2 API │                               │ Local Patent Fixtures   │
         └────────────┬────────────┘                               └────────────┬────────────┘
                      └────────────────────────────┬────────────────────────────┘
                                                   │
                                                   ▼
                               ┌────────────────────────────────────────┐
                               │   2. Preprocessing & Deduplication     │
                               │  (Clean text, ID/DOI dedup, Profiling) │
                               └───────────────────┬────────────────────┘
                                                   │
                                                   ▼
                               ┌────────────────────────────────────────┐
                               │      3. Hybrid RAG Retrieval Layer     │
                               │  - Okapi BM25 (Exact Keywords)         │
                               │  - TF-IDF (1-2 n-grams, Sublinear TF)  │
                               │  - MiniLM-L6-v2 (384-d) + FAISS        │
                               └───────────────────┬────────────────────┘
                                                   │
                                                   ▼
                               ┌────────────────────────────────────────┐
                               │   4. Reciprocal Rank Fusion (k = 60)   │
                               └───────────────────┬────────────────────┘
                                                   │
                                                   ▼
                               ┌────────────────────────────────────────┐
                               │ 5. Cross-Encoder Reranking & Hard Gate │
                               │  (ms-marco-MiniLM-L-6-v2, Gate >= 35)  │
                               └───────────────────┬────────────────────┘
                                                   │
                                                   ▼
                               ┌────────────────────────────────────────┐
                               │  6. Cross-Corpus Relationship Scoring  │
                               │  (10 Pairwise Features + PyTorch ANN)  │
                               └───────────────────┬────────────────────┘
                                                   │
                                                   ▼
                               ┌────────────────────────────────────────┐
                               │ 7. Rationale Extraction & Gap Network  │
                               │  (3-Head Multi-Task PyTorch + Taxonomy)│
                               └───────────────────┬────────────────────┘
                                                   │
                                                   ▼
                               ┌────────────────────────────────────────┐
                               │  8. 6-Factor Scorer & Evidence Gate    │
                               │  (Strict Passage & URL Verification)   │
                               └───────────────────┬────────────────────┘
                                                   │
                                                   ▼
                     ┌─────────────────────────────┼─────────────────────────────┐
                     ▼                             ▼                             ▼
           [React Glassmorphic UI]      [HTML5 3D Universe]          [16-Section PDF Report]
```

---

## 4. End-to-End Project Workflow (14-Stage Pipeline)

Executed by `AnalysisPipelineService.run_analysis(request)` in `backend/app/services/analysis_pipeline.py`:

| Stage | Name | Module | Detailed Process |
| :---: | :--- | :--- | :--- |
| **1** | **Structured Query Decomposition** | `app.analysis.query_parser` (`QueryParser`) | Cleans raw `idea_text`, extracts unigram/bigram technical terms, infers `domain` and `proposed_technology` via pattern banks or noun phrases, and selects salient search keywords. |
| **2** | **Dual-Corpus Ingestion** | `app.ingestion.papers`, `app.ingestion.patents`, `app.ingestion.epo_auth` | Queries OpenAlex Works API (paginated, Bearer/API-key/polite-pool auth, inverted-index abstract reconstruction) and EPO OPS v3.2 (OAuth2 `client_credentials` token cached in memory for 1200s with 60s buffer, resilient CQL title queries + local JSON cache). Requests `top_k * 3` candidates per corpus. |
| **3** | **Preprocessing & Profiling** | `app.ingestion.preprocessing` | Normalizes whitespace, deduplicates papers by `paper_id` and `doi`, deduplicates patents by `patent_id`, strips empty claims, and records profiling stats (`total_input`, `cleaned_output`, `duplicates_removed`). |
| **4** | **Hybrid RAG Indexing & Search** | `app.retrieval.bm25`, `tfidf`, `embeddings`, `vector_index` | Indexes cleaned papers and patents across three retrievers: Okapi BM25 (`rank-bm25` / pure-Python fallback), TF-IDF (`max_features=5000`, `ngram_range=(1, 2)`, `sublinear_tf=True`), and normalized 384-d `all-MiniLM-L6-v2` vectors stored in FAISS `IndexFlatIP`. |
| **5** | **Reciprocal Rank Fusion (RRF)** | `app.retrieval.fusion` | Fuses the ranked lists from BM25, TF-IDF, and FAISS using $RRF(d) = \sum_{m} \frac{1}{60 + r_m(d)}$ and retains the top `top_k * 3` fused candidates while attaching individual retriever scores to each document. |
| **6** | **2nd-Stage Reranking & Hard Relevance Gate** | `app.retrieval.reranking` (`CrossEncoderReranker`) | Scores query–document pairs using `cross-encoder/ms-marco-MiniLM-L-6-v2` combined with field-aware weighting. Enforces hard relevance thresholds (**>= 30.0** for papers, **>= 35.0** for patents) to suppress false prior art, keeping top `request.top_k` of each. |
| **7** | **Cross-Corpus Relationship Analysis** | `app.analysis.relationship_analysis` (`RelationshipAnalyzer`) | Evaluates paper–paper (cosine / citations), patent–patent (cosine / shared CPC/IPC), and paper–patent pairs. Extracts the 10 pairwise RAG features and predicts $P(\text{Related} \mid \text{Paper}, \text{Patent})$ via `DualTowerCrossAttentionRelationshipModel`. |
| **8** | **Sentence-Level Rationale Extraction** | `app.analysis.rationale_extraction` (`RationaleExtractor`) | Splits abstracts, titles, and claims into sentences and extracts typed `EvidenceRecord` spans (`limitation`, `advantage`, `method`, `solution`) using curated academic and patent-restriction keyword banks with sentence-level locations. |
| **9** | **Multi-Task Neural Gap Detection** | `app.features.gap_features`, `app.models.gap_detection_model` | Builds a 12-dimensional normalized gap feature vector per candidate gap and runs `ResearchGapDetectionNetwork` to simultaneously predict **Gap Score** ($\in [0,1]$), **Gap Type** (6 classes), and **Confidence** ($\in [0,1]$). |
| **10** | **Thematic Taxonomy & Deduplication** | `app.analysis.gap_detection` (`GapDetector`) | Categorizes limitations into 6 engineering themes (*Scalability/Complexity*, *Generalization/Robustness*, *Real-Time Latency*, *Explainability/Transparency*, *Dataset/Evaluation*, *Integration/Deployment*) and merges redundant candidates with token Jaccard similarity $> 0.45$ to output **3 to 6 distinct gaps**. |
| **11** | **6-Factor Innovation Scoring** | `app.analysis.innovation_scoring` (`MultidimensionalScorer`) | Evaluates each candidate gap across 6 weighted dimensions (`novelty_potential`, `contextual_relevance`, `gap_strength`, `evidence_strength`, `feasibility`, `differentiation`) to produce a 0–100 `total_innovation_score`. |
| **12** | **Recommendation Generation** | `app.analysis.opportunity_generation` (`OpportunityGenerator`) | Synthesizes dynamic `RecommendationRecord` objects mapping each validated gap to existing research, patent landscape context, advantages, risks, and actionability. |
| **13** | **Strict Evidence Validation** | `app.services.evidence_validation` (`EvidenceValidationService`) | Verifies that every `EvidenceRecord` maps to a retrieved `paper_id` or `patent_id` and strips any ungrounded `supporting_evidence_ids` from gaps and recommendations. |
| **14** | **Persistence, API Response & Reporting** | `app.database.repository`, `routes.py`, `report_generator.py` | Saves the `AnalysisResponse` JSON in SQLite (`analysis_runs`), returns it to the React frontend for tabbed + 3D visualization, and serves on-demand 16-section PDF reports and SSRF-validated paper PDF downloads. |

---

## 5. Research Methodology

### 5.1 Dataset Construction & Leak-Free Partitioning
- **Expanded Corpus (`data/processed/`):**
  - `papers_clean.csv`: **2,199** cleaned research paper records (OpenAlex).
  - `patents_clean.csv`: **343** cleaned patent records (EPO OPS).
  - Total processed records: **2,542** cleaned API records (reported alongside ~2,543 raw/harvested records; expanded from an earlier ~460-sample historical split where imbalanced data caused minority-class collapse).
- **Candidate Pair Dataset (`data/training/all_pairs_labeled.csv`):** **5,544** structured paper–patent candidate pairs.
- **Strict Paper-Grouped Splitting:** Pairs are partitioned by paper identity so that no paper appears across multiple splits, eliminating data leakage:
  - `data/training/train.csv`: **3,947** pairs
  - `data/training/validation.csv`: **863** pairs
  - `data/training/test.csv`: **734** unseen test pairs
- **Independent Ground-Truth Labeling:** Labels are assigned using independent domain pairing rules (`INDEPENDENT_DOMAIN_PAIRS` in `relationship_features.py`) decoupled from model input features, preventing circular labeling.
- **Leak-Free Feature Scaling:** `StandardScaler` (`models/relationship_model/feature_scaler.pkl`) is fitted strictly on training split features and applied identically to validation/test partitions.

### 5.2 Pairwise Feature Engineering (10 Heterogeneous RAG Features)
Defined in `RELATIONSHIP_FEATURE_COLUMNS` (`backend/app/features/relationship_features.py`):

| # | Feature Name | Modality Group | Computation |
| :---: | :--- | :--- | :--- |
| **F1** | `semantic_similarity` | Semantic | Cosine similarity between normalized 384-d `all-MiniLM-L6-v2` paper and patent embeddings |
| **F2** | `tfidf_similarity` | Lexical | Sparse TF-IDF cosine similarity between paper text and patent title/abstract/claims |
| **F3** | `bm25_score` | Retrieval | Normalized Okapi BM25 lexical matching score |
| **F4** | `jaccard_similarity` | Lexical | Token-set Jaccard overlap across full paper vs. patent text |
| **F5** | `word_overlap_count` | Lexical | Shared token count normalized by mean document token length |
| **F6** | `title_similarity` | Lexical | Title-only token Jaccard similarity |
| **F7** | `abstract_similarity` | Semantic / Text | Abstract-only token Jaccard similarity (avoids TF-IDF collinearity) |
| **F8** | `emb_diff_norm` | Semantic | Euclidean $L_2$ norm $\|z_{\text{paper}} - z_{\text{patent}}\|_2$ |
| **F9** | `emb_product_mean` | Semantic | Mean of element-wise Hadamard product $\text{mean}(z_{\text{paper}} \odot z_{\text{patent}})$ |
| **F10** | `publication_year_diff` | Metadata | Absolute temporal distance $|Y_{\text{paper}} - Y_{\text{patent}}|$ |

### 5.3 Gap Candidate Feature Engineering (12 Cross-Corpus Features)
Defined in `GAP_FEATURE_COLUMNS` (`backend/app/features/gap_features.py`), normalized to $[0, 1]$:
1. `evidence_passage_count` (supporting passages / 10)
2. `mean_evidence_confidence` (mean extraction confidence)
3. `paper_limitation_frequency` (paper limitation records / 10)
4. `patent_limitation_frequency` (patent restriction records / 10)
5. `rigid_body_claim_presence` (ratio of patents containing rigid/static/fixed/pre-computed terms)
6. `research_to_patent_coverage_ratio` (`papers_count / max(1, patents_count)`, normalized by 5)
7. `technology_combination_novelty` (inverse co-occurrence novelty signal)
8. `mean_relationship_score` (mean paper–patent neural probability)
9. `min_relationship_score` (minimum paper–patent neural probability)
10. `top_bm25_score` (retrieval signal)
11. `top_faiss_score` (max semantic relationship signal)
12. `domain_breadth` (IPC/CPC diversity signal / 10)

### 5.4 Hybrid Retrieval & Mathematical Formulation
1. **Okapi BM25:** Exact term matching with length normalization ($k_1 = 1.5, b = 0.75$).
2. **TF-IDF:** Sublinear TF scaling with unigrams & bigrams (`ngram_range=(1, 2)`), `max_features=5000`, English stopword removal.
3. **FAISS Dense Search:** $L_2$-normalized `all-MiniLM-L6-v2` embeddings indexed in `faiss.IndexFlatIP` (exact inner product = cosine similarity).
4. **Reciprocal Rank Fusion (RRF):** Combines rank positions $r_m(d)$ across retrievers $M = \{\text{BM25}, \text{TF-IDF}, \text{FAISS}\}$ without requiring cross-retriever score calibration:
   $$\text{RRF}(d) = \sum_{m \in M} \frac{1}{60 + r_m(d)}$$
5. **Field-Aware Reranking:** `CrossEncoderReranker` scores papers (Abstract 35%, Title 25%, Neural 20%, Keywords 10%, Domain 10%) and patents (Claims 30%, Neural 30%, Title 15%, Abstract 15%, Domain 10%).

### 5.5 Training & Regularization Methodology
Implemented in `training/train_models_comparison.py` and `training/train_gap_model.py`:
- **Optimization:** `AdamW` optimizer with weight decay, `ReduceLROnPlateau` learning rate scheduling, and Early Stopping (up to 100+ epoch budget; best epochs observed at Epoch 45 for Model 1 Fine-Tuned, Epoch 36 for Model 2, Epoch 14 for Model 3).
- **Baselines Evaluated Alongside Neural Models:** Logistic Regression, Support Vector Machine (RBF kernel), Random Forest (100 trees), and Gradient Boosting Classifier.
- **Anti-Overfitting Controls:** `BatchNorm1d`, `LayerNorm`, calibrated dropout funnels, residual attention skip connections, and strict validation monitoring.

### 5.6 6-Factor Innovation Scoring Rubric
Configured in `backend/app/config.py` and computed in `MultidimensionalScorer` (`backend/app/analysis/innovation_scoring.py`):

| Factor | Weight | Scoring Logic (0–100 Scale) |
| :--- | :---: | :--- |
| **Novelty Potential** | **0.25** | $\text{clamp}((1.0 - 0.8 \cdot \max(\text{rel\_score})) \times 100)$ — higher when prior-art overlap is lower |
| **Contextual Relevance** | **0.20** | $\min(100, |\text{relationships}| \times 15 + 50)$ |
| **Gap Strength** | **0.20** | `gap.evidence_strength * 100` |
| **Evidence Strength** | **0.15** | $\min(100, |\text{supporting\_evidence\_ids}| \times 30 + 40)$ |
| **Feasibility** | **0.10** | Operational feasibility score (82.5 baseline factor) |
| **Differentiation** | **0.10** | Claim differentiation score (88.0 baseline factor) |

---

## 6. AI & Deep Learning Models Specification

### 6.1 Pretrained Foundation Models (Retrieval & Reranking)
- **Bi-Encoder:** `sentence-transformers/all-MiniLM-L6-v2` (384-dimensional normalized embeddings).
- **Cross-Encoder Reranker:** `cross-encoder/ms-marco-MiniLM-L-6-v2` (`max_length=512`).

### 6.2 Relationship Classification Neural Networks

#### Model 1: Multi-Layer Perceptron (MLP) with Feature Attention (`backend/app/models/baseline_ann.py`)
- **Baseline (`BaselinePaperPatentANN`, 15,957 params):**  
  `BatchNorm1d(10) -> Linear(10, 128) + ReLU + Dropout(0.35) -> Linear(128, 64) + ReLU + Dropout(0.30) -> FeatureAttentionLayer(64) -> Linear(64, 32) + ReLU + Dropout(0.20) -> Linear(32, 1) + Sigmoid`
- **Fine-Tuned (`FineTunedPaperPatentANN`, 16,405 params):**  
  Incorporates `LayerNorm`, `LeakyReLU(0.1)`, calibrated dropout funnel `(0.25 -> 0.20 -> 0.15)`, and a residual skip connection (`h2 + attention(h2)`).

#### Model 2: Deep Feature-Fusion Attention Network (`backend/app/models/feature_fusion_ann.py`) — **Benchmark Champion**
- **Parameters:** **45,122**
- **Architecture:** Partitions the 10 input features into 4 domain-specific projection branches (each projected with `LayerNorm + GELU + Dropout(0.20)`):
  1. **Semantic Branch** (`[0, 6, 7, 8]` — 4 features)
  2. **Lexical Branch** (`[1, 3, 4, 5]` — 4 features)
  3. **Retrieval Branch** (`[2]` — 1 feature)
  4. **Metadata Branch** (`[9]` — 1 feature)
- **Group Saliency Attention (`GroupSaliencyAttention`):** Computes softmax weights $\alpha_k$ across the 4 modality representations (`Linear -> Tanh -> Linear -> Softmax`) before flattening into the classification head (`Dense(128) + BatchNorm1d + ReLU + Dropout(0.25) -> Dense(64) + LayerNorm + ReLU + Dropout(0.20) -> Linear(1) + Sigmoid`).

#### Model 3: Siamese Dual-Tower Network with Cross-Attention (`siamese_cross_attention_ann.py` & `relationship_model.py`)
- **Parameters:** **1,417,025** (`SiameseCrossAttentionANN`)
- **Dual Encoders:** `PaperTowerEncoder` and `PatentTowerEncoder` (`Linear(384, 256) + LayerNorm + GELU + Dropout -> Linear(256, 256) + LayerNorm`).
- **Bidirectional Multi-Head Cross-Attention (`BiDirectionalCrossAttention`):** 4 attention heads ($d_k = 64$) where Paper attends to Patent ($A_{p \to pt}$) and Patent attends to Paper ($A_{pt \to p}$) with residual connections, `LayerNorm`, mean pooling, and interaction tensor $[z_p, z_{pt}, |z_p - z_{pt}|, z_p \odot z_{pt}]$.
- **Multimodal Fusion:** Concatenates direct tower interaction (`1024-d`), cross-attention interaction (`1024-d`), and RAG projection (`Dense(10, 64)`), forming a `2112-d` vector fed to `Dense(256) -> Dense(64) -> Dense(1) + Sigmoid`.
- *Runtime Note:* In the live backend (`AnalysisPipelineService` / `RelationshipAnalyzer`), `models/relationship_model/relationship_model.pt` is loaded using `DualTowerCrossAttentionRelationshipModel` (`backend/app/models/relationship_model.py`), while `training/train_models_comparison.py` benchmarks Models 1, 2, and 3 side by side.

### 6.3 Multi-Task Research Gap Detection Network (`backend/app/models/gap_detection_model.py`)
- **Class:** `ResearchGapDetectionNetwork` (`models/gap_detection_model/gap_detection_model.pt`)
- **Input:** 12-dimensional normalized gap candidate feature vector.
- **Structure:**
  1. `input_encoder`: `Linear(12, 128) + LayerNorm(128) + ReLU + Dropout(0.25)`
  2. `feature_attention`: `FeatureAttention(128)` (`Linear -> Tanh -> Linear -> Softmax`)
  3. `backbone`: `Linear(128, 128) + LayerNorm + ReLU + Dropout -> Linear(128, 64) + LayerNorm + ReLU + Dropout`
  4. **3 Simultaneous Output Heads:**
     - **Head 1 (`gap_score_head`):** `Linear(64, 32) -> ReLU -> Linear(32, 1) -> Sigmoid` $\to$ Gap Significance $\in [0, 1]$
     - **Head 2 (`gap_type_head`):** `Linear(64, 32) -> ReLU -> Linear(32, 6)` $\to$ 6 Gap Classes: `TECHNICAL_GAP`, `RESEARCH_TO_APPLICATION_GAP`, `COMBINATION_GAP`, `PATENT_COVERAGE_GAP`, `APPLICATION_GAP`, `INSUFFICIENT_EVIDENCE`
     - **Head 3 (`confidence_head`):** `Linear(64, 16) -> ReLU -> Linear(16, 1) -> Sigmoid` $\to$ Grounding Confidence $\in [0, 1]$

---

## 7. Empirical Benchmarks & Evaluation Results

All results below are directly recorded in `reports/model_comparison.csv`, `reports/baseline_results.csv`, `reports/retrieval_ranking_metrics.csv`, and `reports/downstream_gap_evaluation.csv` on **734 unseen test pairs**.

### 7.1 Classification Performance Comparison (734 Unseen Test Pairs)

| Category | Model | Train Acc | Val Acc | Test Acc | Precision | Recall | F1-Score | ROC-AUC | PR-AUC | Params | Latency (ms) |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Classical ML | Logistic Regression | 87.00% | 85.28% | 85.69% | 74.44% | 90.31% | 0.8161 | 0.9304 | 0.8844 | 10 | 0.001 |
| Classical ML | SVM (RBF) | 94.35% | 92.82% | 91.14% | 86.97% | 87.98% | 0.8748 | 0.9552 | 0.9482 | 10 | 0.074 |
| Classical ML | Random Forest (100 trees) | 98.43% | 98.73% | 97.96% | 100.0% | 94.19% | 0.9701 | 0.9678 | 0.9730 | 10 | 0.020 |
| Classical ML | Gradient Boosting | 98.63% | 98.73% | 97.96% | 100.0% | 94.19% | 0.9701 | 0.9707 | 0.9754 | 10 | 0.002 |
| **Model 1 Base** | Existing ANN (Baseline) | 94.35% | 94.67% | 93.05% | 87.36% | 93.80% | 0.9047 | 0.9722 | 0.9729 | 15,957 | 0.003 |
| **Model 1 Tuned** | Existing ANN (Fine-Tuned) | 96.00% | 96.64% | 94.96% | 92.34% | 93.41% | 0.9287 | 0.9707 | 0.9724 | 16,405 | 0.012 |
| **Model 2 (Best ANN)** | **Feature-Fusion ANN w/ Attention** | **98.13%** | **98.15%** | **97.28%** | **98.77%** | **93.41%** | **0.9602** | 0.9706 | **0.9743** | **45,122** | **0.007** |
| **Model 3** | Siamese Cross-Attention ANN | 98.48% | 94.90% | 92.37% | 86.59% | 92.64% | 0.8951 | **0.9817** | 0.9742 | 1,417,025 | 0.061 |

> **Historical Comparison (`reports/baseline_results.csv`):** Prior to dataset expansion and class-weighted calibration (on the smaller ~460-sample imbalanced split), Models 1 and 2 suffered minority-class collapse at **36.84%** test accuracy (F1 = `0.0`), while Model 3 scored **68.42%** (F1 = `0.7931`). Data expansion to 5,544 leak-free pairs resolved this collapse completely.

### 7.2 Cross-Corpus Retrieval Ranking Metrics (`reports/retrieval_ranking_metrics.csv`)

| Model | MRR | P@3 | P@5 | P@10 | R@3 | R@5 | R@10 | NDCG@3 | NDCG@5 | NDCG@10 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Existing ANN (Baseline) | 0.9788 | 0.6142 | 0.4427 | 0.2798 | 0.8678 | 0.9185 | 0.9908 | 0.9778 | 0.9764 | 0.9818 |
| Existing ANN (Fine-Tuned) | 0.9747 | 0.6142 | 0.4472 | 0.2798 | 0.8678 | 0.9320 | 0.9908 | 0.9737 | 0.9785 | 0.9792 |
| **Feature-Fusion ANN** | **0.9843** | **0.6142** | **0.4472** | **0.2798** | 0.8678 | 0.9245 | 0.9908 | **0.9820** | **0.9840** | **0.9863** |
| Siamese Cross-Attention | 0.9682 | 0.6180 | 0.4449 | 0.2809 | 0.8800 | 0.9307 | 0.9922 | 0.9737 | 0.9725 | 0.9752 |

### 7.3 Downstream Gap Quality Evaluation (`reports/downstream_gap_evaluation.csv`)

| Model | Rel Evidence Score | Gaps Detected | Mean Gap Score | Mean Confidence | Passages / Gap | Anti-Repetition Passed | Grounding Rate |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Existing ANN (Baseline) | 0.58 | 4 | 86.90 | 81.38% | 1.5 | Yes | **100% (1.0)** |
| Existing ANN (Fine-Tuned) | 0.65 | 4 | 86.85 | 84.33% | 1.5 | Yes | **100% (1.0)** |
| Feature-Fusion ANN | 0.55 | 4 | 85.22 | 78.92% | 1.5 | Yes | **100% (1.0)** |
| Siamese Cross-Attention | 0.82 | 4 | 85.07 | 85.80% | 1.5 | Yes | **100% (1.0)** |

---

## 8. Complete Technology Stack

| Layer | Technology / Package | Version / Spec | Role in Project |
| :--- | :--- | :--- | :--- |
| **Runtime** | Python | 3.10 – 3.13 | Core backend, ML training, and ingestion runtime |
| **Web API** | FastAPI + Uvicorn | `>=0.110.0` / `>=0.28.0` | Asynchronous REST API & ASGI server (`app/main.py`) |
| **Validation** | Pydantic & pydantic-settings | `>=2.6.0` / `>=2.2.0` | Strict request/response schemas and `.env` config |
| **Deep Learning** | PyTorch | 2.x | Model 1, Model 2, Model 3, and Multi-Task Gap Network |
| **Embeddings / NLP** | `sentence-transformers` | `>=2.6.0` | `all-MiniLM-L6-v2` (384-d) & `ms-marco-MiniLM-L-6-v2` |
| **Vector Search** | `faiss-cpu` | `>=1.8.0` | `IndexFlatIP` dense cosine similarity indexing |
| **Lexical Search** | `rank-bm25` & `scikit-learn` | `>=0.2.2` / `>=1.4.0` | Okapi BM25, TF-IDF, `StandardScaler`, ML baselines |
| **Data & Graphs** | NumPy, Pandas, NetworkX | `>=1.26.0`, `>=2.2.0`, `>=3.2.1` | Feature matrices, CSV/Parquet processing, graph utilities |
| **Database** | SQLite + SQLAlchemy | `>=2.0.28` | Persistent storage of `DBAnalysisRun` records (`innovation_system.db`) |
| **PDF & Charts** | ReportLab & Matplotlib | `Agg` backend | Automated 16-section research PDF reports & benchmark plots |
| **External APIs** | OpenAlex REST & EPO OPS v3.2 | HTTPS / OAuth2 | Live academic papers and European patent claims |
| **Frontend UI** | React + Vite | `^18.2.0` / `^5.1.4` | Interactive single-page application (`frontend/`) |
| **Icons & Styling** | `lucide-react` + CSS3 | `^0.344.0` | Custom dark/light glassmorphic UI & HTML5 3D Canvas |
| **Testing** | `pytest` & `unittest` | `>=8.0.0` | Health, report generation, and SSRF validation tests |

---

## 9. Backend API, Database, Security & Reporting

### 9.1 FastAPI REST Endpoints (`backend/app/api/routes.py`, Prefix: `/api`)

| Method | Endpoint | Purpose |
| :---: | :--- | :--- |
| `GET` | `/api/health` | Returns service health and loaded embedding model name |
| `GET` | `/api/health/diagnostics` | Live connectivity checks for OpenAlex and EPO OPS APIs |
| `POST` | `/api/ideas/analyze` | Executes the full 14-stage pipeline, saves to SQLite, returns `AnalysisResponse` |
| `GET` | `/api/analyses/{analysis_id}` | Retrieves a stored `AnalysisResponse` from SQLite by ID |
| `GET` | `/api/analyses/{analysis_id}/evidence` | Returns extracted evidence records for a stored analysis |
| `POST` | `/api/search/papers` | Direct OpenAlex / Mock paper search (`query`, `top_k`) |
| `POST` | `/api/search/patents` | Direct EPO OPS / Mock patent search (`query`, `top_k`) |
| `GET` | `/api/reports/{analysis_id}/pdf` | Generates and streams the 16-section PDF report from a saved run |
| `POST` | `/api/reports/generate` | Generates PDF report from either `analysis_id` or a frontend JSON payload |
| `GET` | `/api/papers/download` | Securely streams verified external paper PDFs (`url`, `title`) |

### 9.2 Database Schema (`backend/app/database/models.py`)
Table `analysis_runs` (`DBAnalysisRun`):
- `analysis_id` (`String`, primary key, indexed)
- `status` (`String`: `"success"`, `"partial_success"`, or `"failed"`)
- `idea_id` (`String`, indexed)
- `original_text` (`Text`)
- `domain` (`String`)
- `proposed_technology` (`String`)
- `created_at` (`DateTime`, UTC)
- `raw_response_json` (`Text` — serialized full `AnalysisResponse`)

### 9.3 SSRF Hardening on Paper Downloads (`backend/app/services/paper_download.py`)
`validate_url_security` enforces:
- Protocol restriction (`http` / `https` only).
- Hostname denylist (`localhost`, `127.0.0.1`, `::1`, `0.0.0.0`, `metadata.google.internal`, `169.254.169.254`, `*.local`, `*.internal`).
- DNS resolution & IP inspection blocking private, loopback, reserved, link-local, multicast, and unspecified IP ranges.
- 50 MB size cap (`MAX_PDF_SIZE_BYTES`) and 15-second timeout (`REQUEST_TIMEOUT_SECONDS`).

### 9.4 16-Section Automated PDF Report (`backend/app/services/report_generator.py`)
Generates publication-grade PDFs using ReportLab with a two-pass `NumberedCanvas` ("Page X of Y", running headers/footers) and embedded Matplotlib figures:
1. Report Cover Page
2. Executive Summary
3. Search and Data Collection Summary
4. Research Paper Results
5. Research Paper Table
6. Individual Paper Download Information
7. Patent Results
8. Patent Table
9. Paper–Patent Relationship Analysis
10. Research Gap Analysis
11. Research Gap Visualizations
12. Innovation Assessment
13. Recommended Research Directions
14. Model Information
15. System Methodology
16. Final Recommendation

---

## 10. Frontend Web Application & 3D Visualization

Built with **React 18 + Vite** (`frontend/src/App.jsx` and `frontend/src/components/`):
- **Landing & Submission Flow:** `Navbar.jsx`, `HeroSection.jsx`, `WhySection.jsx`, `ModulesShowcase.jsx`, `EnvironmentSection.jsx`, `Dashboard3DSpotlight.jsx`, `IdeaForm.jsx`, `ConsultationModal.jsx`.
- **8 Interactive Analysis Tabs (`App.jsx`):**
  1. **Overview & Recommendations:** `ModelEvaluationDashboard.jsx`, `ScoreBreakdown.jsx`, embedded `Innovation3DGraph.jsx`, `OpportunityCards.jsx`, and 1-click **Download Complete Research Report**.
  2. **3D Animated Universe (`Innovation3DGraph.jsx`):** Custom HTML5 `<canvas>` 3D topology rendering the core research idea (cyan) surrounded by orbiting paper nodes (blue), patent nodes (gold), and gap nodes (rose), supporting mouse drag rotation, zoom, play/pause, and node click inspection.
  3. **Research Papers (`PaperResults.jsx`):** Displays retrieved papers with relevance tiers, citation counts, open-access badges, and verified PDF download buttons.
  4. **Patent Literature (`PatentResults.jsx`):** Displays EPO patents with assignees, inventors, IPC/CPC classifications, claims, and Espacenet links.
  5. **Cross-Corpus Matrix (`CrossCorpusGraph.jsx`):** Displays paper–paper, patent–patent, and paper–patent neural relationship links.
  6. **Gap Analysis (`GapAnalysis.jsx`):** Shows thematic research gaps, significance scores, confidence, and supporting citations.
  7. **Evidence Inspector (`EvidencePanel.jsx`):** Auditable list of extracted limitation/advantage/method/solution sentences and source URLs.
  8. **Model Benchmarks (`ModelEvaluationDashboard.jsx`):** Interactive viewer displaying KPI cards and 7 visual charts (`accuracy_before_after.png`, `f1_comparison.png`, `roc_curves.png`, `confusion_matrices_before_after.png`, `training_validation_loss_all_models.png`, `research_gap_scores.png`, `professor_dashboard.png`).

---

## 11. Repository Structure & Key Modules

```text
CROSS-CORPUS-INNOVATION-ASSESSMENT-RP/
├── backend/
│   ├── app/
│   │   ├── analysis/        # query_parser.py, relationship_analysis.py, rationale_extraction.py,
│   │   │                    # gap_detection.py, innovation_scoring.py, opportunity_generation.py
│   │   ├── api/             # routes.py, schemas.py
│   │   ├── database/        # models.py, repository.py, session.py
│   │   ├── features/        # relationship_features.py (10 features), gap_features.py (12 features)
│   │   ├── ingestion/       # papers.py, patents.py, epo_auth.py, preprocessing.py, mock_data.py
│   │   ├── models/          # baseline_ann.py, feature_fusion_ann.py, siamese_cross_attention_ann.py,
│   │   │                    # relationship_model.py, gap_detection_model.py, paper_encoder.py,
│   │   │                    # patent_encoder.py, cross_attention.py
│   │   ├── retrieval/       # bm25.py, tfidf.py, embeddings.py, vector_index.py, fusion.py, reranking.py
│   │   ├── services/        # analysis_pipeline.py, evidence_validation.py, paper_download.py,
│   │   │                    # report_generator.py, health_check.py
│   │   ├── config.py        # Pydantic Settings & rubric weights
│   │   └── main.py          # FastAPI entrypoint
│   ├── tests/               # diagnose_env.py, verify_health.py
│   ├── verify_features.py   # Unittest verification suite (PDF generation & SSRF protection)
│   ├── innovation_system.db # SQLite database
│   └── requirements.txt
├── data/
│   ├── cache/               # Cached embeddings & EPO patent cache
│   ├── processed/           # papers_clean.csv (2,199), patents_clean.csv (343)
│   └── training/            # all_pairs_labeled.csv (5,544), train.csv (3,947), validation.csv (863), test.csv (734)
├── docs/                    # architecture.md, dataset_sources.md, MODELS_AND_TECH_STACK.md,
│                            # research_paper.md, Research_Methodology_IEEE.pdf, PROJECT_DOCUMENTATION.md
├── frontend/
│   ├── src/
│   │   ├── components/      # 18 React UI & visualization components
│   │   ├── services/api.js  # REST client pointing to http://127.0.0.1:8001/api
│   │   └── App.jsx
│   └── package.json
├── models/
│   ├── baseline/            # Preserved baseline checkpoints
│   ├── finetuned/           # Fine-tuned checkpoints (model1, model2, model3, gap_detection_model)
│   ├── relationship_model/  # relationship_model.pt & feature_scaler.pkl
│   └── gap_detection_model/ # gap_detection_model.pt
├── notebooks/
│   └── cross_corpus_innovation_pipeline.ipynb   # 29-section academic reproducible notebook
├── reports/
│   ├── figures/             # Publication-quality PNG evaluation charts
│   ├── baseline_results.csv
│   ├── model_comparison.csv
│   ├── retrieval_ranking_metrics.csv
│   └── downstream_gap_evaluation.csv
└── training/                # collect_expanded_dataset.py, train_models_comparison.py, train_gap_model.py,
                             # evaluate_retrieval_and_gaps.py, generate_visualizations.py, ablation_study.py
```

---

## 12. Setup, Execution & Reproducibility

### 12.1 Running the Application Locally
1. **Backend Server:**
   - Note: `frontend/src/services/api.js` targets `http://127.0.0.1:8001/api` (default `uvicorn` example in `app/main.py` uses port `8000`, so pass `--port 8001` when pairing with the React dev server).
   ```powershell
   cd backend
   .\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8001
   ```
   - Swagger UI: `http://127.0.0.1:8001/docs`
   - Health Check: `http://127.0.0.1:8001/api/health`

2. **Frontend Dev Server:**
   ```powershell
   cd frontend
   npm install
   npm run dev -- --host 127.0.0.1 --port 5173
   ```
   - Web Dashboard: `http://127.0.0.1:5173/`

### 12.2 Reproducing Model Training, Evaluation & Charts
```powershell
# 1. Train & benchmark ML baselines + Models 1, 2, 3
python training/train_models_comparison.py

# 2. Train Multi-Task Gap Detection Network
python training/train_gap_model.py

# 3. Evaluate cross-corpus retrieval (MRR, P@K, NDCG@K) & downstream gap quality
python training/evaluate_retrieval_and_gaps.py

# 4. Generate publication-quality figures
python training/generate_visualizations.py
```

### 12.3 Verification Tests
- `backend/verify_features.py`: Tests `/api/reports/{analysis_id}/pdf`, `/api/reports/generate`, and SSRF rejection on loopback, metadata IP (`169.254.169.254`), and unsupported protocols.
- `backend/tests/verify_health.py` & `backend/tests/diagnose_env.py`: Environment and API diagnostic checks.

---

## 13. Operational Scope & Legal Disclaimer

This platform is an **applied AI research and decision-support prototype**. Computational novelty, differentiation, and prior-art relevance scores provide preliminary analytical intelligence grounded in retrieved academic and patent texts. The system **does not** establish legal patentability, legal freedom-to-operate (FTO), automated patent filing, or guaranteed commercial viability; formal IP decisions require qualified legal and domain expertise.

