# AURA M&A — Executive Project Summary
### Problem Statement, Objective, Architecture, Methodology & Empirical Results

**Author:** Vijay Karthik  
**Institution:** RV University, Bengaluru  
**Project:** AURA M&A (Autonomous Underwriting & Risk Analysis for Mergers & Acquisitions)  
**Publication Title:** *A Transparent Multi-Criteria Framework for Strategic Acquisition Target Selection and Synergy Valuation* (IEEE Conference Format)

---

## 1. Problem Statement

Corporate development, investment banking, and private equity teams evaluate dozens of candidate targets before submitting an Indication of Interest (IOI) or Letter of Intent (LOI). In current industry practice, this process suffers from **three critical structural flaws**:

1. **Non-Compensatory Rejection (The "Rigid Hurdle" Flaw):**  
   Target screening is predominantly performed using rigid spreadsheet hurdle filters (e.g., `EV/ARR <= 10x` AND `Rule of 40 >= 40%`). Because these filters are conjunctive and binary, a target that narrowly breaches a single valuation hurdle (e.g., trading at $10.5\times$ or $11.0\times$ ARR) is discarded immediately—even if its net dollar retention (125%+), gross margin profile, and strategic moat are exceptional.
2. **Disconnected Synergy Guessing (The "Synergy Trap"):**  
   Post-merger synergies—which justify the substantial 20% to 40% control premium paid in technology transactions—are typically introduced late in due diligence as single-point, static guesses in a financial model. Acquirers routinely overpay for targets based on unhedged synergy hopes, leading to massive post-merger write-downs (empirically, over 60% of tech acquisitions fail to create shareholder value).
3. **Black-Box Unsuitability for Fiduciary Governance:**  
   While modern Machine Learning (ML) models can predict exit likelihoods, investment committees and corporate boards operate under legal and fiduciary accountability. They cannot approve multi-hundred-million-dollar transactions based on unexplainable "black-box" scores; they require contestable, mathematically auditable rationales.

---

## 2. Objective

The objective of this project is to design, mathematically formulate, and deploy an end-to-end, cloud-native **Decision Support System (DSS)** that bridges early-stage strategic acquisition screening with late-stage probabilistic synergy underwriting.

Specifically, the project aims to:
* **Formalize Strategic Mandates:** Translate qualitative board acquisition theses into mathematically consistent criterion weightings using the **Analytic Hierarchy Process (AHP)**, governed by Saaty's Consistency Ratio ($CR < 0.10$).
* **Enable Compensatory Target Ranking:** Rank acquisition targets using **TOPSIS**, allowing exceptional strengths in strategic metrics (e.g., Rule of 40, Net Retention) to compensate for isolated valuation multiples.
* **Provide Intrinsic Auditability:** Decompose overall closeness scores into per-criterion squared Euclidean distance deficits ($s_{ij}$) to isolate exact operational bottlenecks, and validate ranking stability across **10,000 Dirichlet weight perturbations**.
* **Quantify Control Premium Recovery:** Underwrite post-merger cash flows using a **20,000-iteration Monte Carlo simulation** incorporating triangular operational distributions and explicit execution-risk haircuts ($\theta$).
* **Deliver Enterprise Cloud Architecture:** Instantiate the framework into a production-grade, serverless platform on **AWS** across 20 active services with zero idle costs and strict FinOps credit protection.

---

## 3. Architecture

The system is structured across two synchronized architectural dimensions: the **Mathematical 4-Stage Decision Architecture** and the **AWS Cloud-Native Implementation Architecture**.

### A. Mathematical 4-Stage Decision Architecture

```
[Stage 1: Mandate Formalization]
   │  • Pairwise Comparison Matrix A (n x n)
   │  • Eigenvector Weighting: Aw = λ_max w
   │  • Consistency Validation: CR = CI / RI < 0.10
   ▼
[Stage 2: Compensatory Multi-Criteria Ranking]
   │  • Vector Normalization: v_ij = w_j * (x_ij / sqrt(∑ x_kj^2))
   │  • Positive (v+) and Negative (v-) Ideal Solutions
   │  • Closeness Coefficient: C_i = D_i^- / (D_i^+ + D_i^-)
   ▼
[Stage 3: Intrinsic Auditability & Sensitivity]
   │  • Distance Attribution Decomposition: s_ij = (v_ij - v_j^+)^2 / ∑(v_ik - v_k^+)^2
   │  • Dirichlet Weight Perturbation: w^(k) ~ Dirichlet(αw), N = 10,000
   │  • Spearman Rank-Order Correlation: ρ_bar >= 0.85
   ▼
[Stage 4: Probabilistic Synergy Underwriting]
      • Annual Run-Rate Synergies: S = ARR * [(u_x + u_p)μ + c_g*κ_g + c_s*κ_s]
      • Discounted Present Value: V_S = (θ * S) / (r - g) - I
      • Monte Carlo Simulation (N = 20,000)
      • Hurdle Recovery Decision: P(V_S >= π * EV)
```

### B. AWS Cloud-Native Platform Architecture (Account: `163076556644`)

* **Edge & Ingress Layer:** Amazon Route 53 (`auramna.deal`), AWS Certificate Manager (wildcard TLS 1.3), AWS WAFv2 (Web ACL protecting authentication), CloudFront Origin Access Control (SigV4 OAC), and Amazon S3 Static Website Hosting.
* **Compute & Regulatory Proxy Layer:** AWS Lambda (`aura-mna-data-proxy` with dedicated Lambda Function URL for SEC EDGAR/NSE India filings) and AWS Lambda (`aura-mna-engine` for valuation and DCF computation) exposed via Amazon API Gateway (`/prod`).
* **Data Storage & Virtual Data Room (VDR):** Amazon DynamoDB (`aura-mna-targets` and `aura-mna-pipeline-deals` in On-Demand mode) + Amazon S3 VDR Vault (confidential CIM/NDA bucket) + Amazon S3 Glacier (automated 90-day cold archival rule).
* **Asynchronous Diligence Pipeline:** AWS Step Functions (5-stage diligence state machine), Amazon SQS (CIM ingestion queue) + Dead-Letter Queue (DLQ), Amazon EventBridge (daily midnight market cron), and Amazon SNS (deal alert fan-out).
* **Security & FinOps Layer:** Amazon Cognito (User Pool with RBAC), AWS KMS (Customer Managed Key with annual rotation), AWS Secrets Manager, Amazon CloudWatch (centralized logging), and AWS Budgets ($20/month credit guard).
* **AI & Document Intelligence:** Amazon Bedrock (Serverless foundation models for IC memo generation) and Amazon Textract (OCR table and balance sheet extraction from CIM PDFs).

---

## 4. Brief Methodology

The mathematical methodology executes sequentially:

### Step 1: AHP Weight Elicitation
The acquisition committee creates an $n \times n$ reciprocal pairwise comparison matrix $\mathbf{A} = [a_{jk}]$, where $a_{jk} \in \{1/9, \dots, 1, \dots, 9\}$. The normalized weight vector $\mathbf{w}$ is derived via principal eigenvector decomposition:
$$\mathbf{A}\mathbf{w} = \lambda_{\max}\mathbf{w}, \quad \sum_{j=1}^n w_j = 1$$
Consistency is confirmed using Saaty's Consistency Ratio ($CR = \frac{(\lambda_{\max} - n)/(n - 1)}{RI_n} < 0.10$).

### Step 2: Compensatory TOPSIS Ranking
Raw target metrics $\mathbf{X} = [x_{ij}]_{m \times n}$ are vector-normalized and weighted:
$$v_{ij} = w_j \cdot \frac{x_{ij}}{\sqrt{\sum_{k=1}^m x_{kj}^2}}$$
Euclidean distances to the Positive Ideal Solution ($D_i^+$) and Negative Ideal Solution ($D_i^-$) are computed, yielding the relative closeness coefficient:
$$C_i = \frac{D_i^-}{D_i^+ + D_i^-}, \quad C_i \in [0, 1]$$

### Step 3: Local Attribution ($s_{ij}$) & Dirichlet Perturbation
To eliminate black-box obscurity, the percentage of target $i$'s distance deficit attributable to criterion $j$ is calculated:
$$s_{ij} = \frac{(v_{ij} - v_j^+)^2}{\sum_{k=1}^n (v_{ik} - v_k^+)^2}, \quad \sum_{j=1}^n s_{ij} = 1.0$$
To evaluate subjective weight sensitivity, $N = 10,000$ perturbed weight vectors are drawn from a Dirichlet distribution centered on base weights: $\mathbf{w}^{(k)} \sim \mathrm{Dirichlet}(\alpha \mathbf{w})$, measuring the probability of ranking first $P_i(\text{first})$ and mean Spearman rank correlation $\bar{\rho}$.

### Step 4: Probabilistic Monte Carlo Synergy Valuation
For leading candidates, annual run-rate synergies $S$ are calculated from cross-sell uptake ($u_x$), pricing power ($u_p$), COGS reduction ($c_g$), and SG&A consolidation ($c_s$):
$$S = \mathrm{ARR} \cdot \left[ (u_x + u_p)\mu + c_g \kappa_g + c_s \kappa_s \right]$$
The net present value of synergies $V_S$ under an execution-risk haircut $\theta = 0.60$ is:
$$V_S = \frac{\theta \cdot S}{r - g} - I$$
Across 20,000 Monte Carlo iterations parameterized with triangular distributions, the model outputs the probability distribution of recovering the control premium $\pi$:
$$P(V_S \ge \pi \cdot \mathrm{EV})$$

---

## 5. Experimental & Empirical Results

The framework was evaluated across three distinct dimensions:

### 1. Illustrative SaaS Demonstration (8 Targets, 7 Strategic Criteria)
* **Ranking Outcome:** Target $T_5$ took 1st place ($C_5 = 0.718$), followed by $T_3$ ($C_3 = 0.675$) and $T_1$ ($C_1 = 0.651$).
* **Explainability Insights ($s_{ij}$):** Attribution revealed that $T_5$ won due to balanced capital efficiency (Rule of 40 = 61%, NDR = 121%), with distance deficits evenly spread across Tech Fit (37.2%), Growth (34.5%), and EV/ARR (26.6%). In contrast, $T_3$ suffered heavily from valuation penalties (EV/ARR contributed 51.1% of its deficit due to trading at $14.0\times$ ARR).
* **Dirichlet Stability:** Across 10,000 weight perturbations ($\alpha = 60$), $T_5$ retained the top rank in **67.9% of iterations** with a high mean Spearman correlation of **$\bar{\rho} = 0.921$**, proving high ranking stability.
* **Synergy Valuation & Premium Recovery:**
  * For $T_5$ ($\mathrm{EV} = \$735\text{M}$ at $10.5\times$ ARR), the simulated mean synergy NPV was **\$40.00M** (5.4% of EV).
  * **Control Premium Recovery:**
    * $P(V_S \ge 3\% \text{ premium}) = \mathbf{0.981}$ (98.1% confidence)
    * $P(V_S \ge 5\% \text{ premium}) = \mathbf{0.624}$ (62.4% confidence)
    * $P(V_S \ge 10\% \text{ premium}) = \mathbf{0.000}$ (0% confidence)
  * **Decision Value:** The model proved that while $T_5$ is the top strategic choice, its plausible synergies **cannot justify an acquisition premium above 5%**, preventing the acquirer from entering a value-destroying transaction.
  * **Sensitivity Drivers:** Cross-sell uptake dominated synergy variance (Pearson $r = 0.82$), followed by SG&A reduction ($r = 0.38$) and pricing power ($r = 0.33$).

### 2. Empirical Benchmark on 25 Historical Tech Acquisitions
Benchmarking against real-world technology transactions (including reference profiles like Salesforce/Slack, Cisco/Duo Security, Cisco/Splunk, Datadog/Cloudcraft):
* **Rigid Hurdle Baseline ($\mathcal{F}_{\text{rigid}}$):** Conventional screening (`EV/ARR <= 10x` AND `Rule of 40 >= 40%`) selected only 6 targets, incurring **11 false negatives**—a **64.7% false-rejection rate on accretive deals**. Transformative targets like Slack ($24.5\times$), Duo Security ($11.2\times$), and MuleSoft ($16.0\times$) were discarded outright solely due to rigid valuation ceilings.
* **Proposed Compensatory Model:** Successfully captured 9 of the top 10 positions with high-synergy targets (**90.0% precision in top-10**), recovering **65% of high-synergy candidates** falsely rejected by conventional hurdle screens.

### 3. Cloud Performance & FinOps Benchmark
* **Deployment Footprint:** 20 verified active services running live in AWS Account `163076556644` (`us-east-1`).
* **Latency:** Sub-100ms response time for SEC EDGAR regulatory searches via dedicated serverless Lambda proxy.
* **Financial Engineering (FinOps):** 100% serverless, event-driven design with **$0.00 actual monthly spend** (forecasted ~$0.07/month) protected by an active $20 AWS Budgets guard, compared to legacy provisioned EC2/RDS setups costing $120–$180/month.
